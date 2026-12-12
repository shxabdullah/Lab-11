"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { CartDrawer } from "./cart";
import { Catalog } from "./catalog";
import { Checkout } from "./checkout";
import { AccountModal, Hero, StoreBenefits, StoreFooter } from "./store-sections";
import { calculateCart, cartStorageKey, fallbackProducts, readCart, request, type Cart, type CartEntry, type Product } from "./store-data";
import { registerStoreTools } from "./store-tools";

type Session = {
  user: { name: string | null; email: string } | null;
  signInUrl: string;
  signOutUrl: string;
};

const initialSession: Session = {
  user: null,
  signInUrl: "/signin-with-chatgpt?return_to=%2Fstore.html",
  signOutUrl: "/signout-with-chatgpt?return_to=%2Fstore.html",
};

type Bootstrap = {
  Offcanvas: { getOrCreateInstance: (element: Element) => { hide: () => void } };
  Modal: { getOrCreateInstance: (element: Element) => { show: () => void } };
  Collapse: { getOrCreateInstance: (element: Element, options: { toggle: boolean }) => { hide: () => void } };
  Toast: { getOrCreateInstance: (element: Element, options: { delay: number }) => { show: () => void } };
};

function getBootstrap() {
  return (window as Window & { bootstrap?: Bootstrap }).bootstrap;
}

function openCheckout(cart: Cart) {
  if (!cart.itemCount) throw new Error("Your cart is empty.");
  const drawer = document.getElementById("cartDrawer");
  const modal = document.getElementById("checkoutModal");
  const bootstrap = getBootstrap();
  if (!bootstrap || !drawer || !modal) throw new Error("Checkout is still loading.");
  const showModal = () => bootstrap.Modal.getOrCreateInstance(modal).show();
  if (drawer.classList.contains("show")) {
    drawer.addEventListener("hidden.bs.offcanvas", showModal, { once: true });
    bootstrap.Offcanvas.getOrCreateInstance(drawer).hide();
  } else {
    showModal();
  }
  return { status: "checkout_opened", itemCount: cart.itemCount };
}

function StoreHeader({ session, count }: { session: Session; count: number }) {
  const { user, signOutUrl } = session;
  function closeNavigation() {
    const navigation = document.getElementById("mainNav");
    if (navigation?.classList.contains("show")) getBootstrap()?.Collapse.getOrCreateInstance(navigation, { toggle: false }).hide();
  }

  return (
    <header>
      <nav className="navbar navbar-expand-lg fixed-top" aria-label="Primary navigation">
        <div className="container-xl">
          <a className="navbar-brand" href="#top" aria-label="North and Pine home">
            <span className="brand-mark" aria-hidden="true">N</span><span>North &amp; Pine</span>
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav mx-auto gap-lg-3">
              <li className="nav-item"><a className="nav-link" href="#shop" onClick={closeNavigation}>Shop</a></li>
              <li className="nav-item"><a className="nav-link" href="#reviews" onClick={closeNavigation}>Reviews</a></li>
              <li className="nav-item"><a className="nav-link" href="#promise" onClick={closeNavigation}>Our promise</a></li>
            </ul>
            <div className="d-flex flex-wrap gap-2 align-items-center nav-actions">
              <div className="dropdown account-dropdown">
                <button className="btn btn-link nav-account" id="accountButton" type="button" data-bs-toggle={user ? "dropdown" : "modal"} data-bs-target={user ? undefined : "#authModal"} aria-expanded={user ? false : undefined}>
                  <i className="bi bi-person" aria-hidden="true" />
                  <span>{user ? `Hi, ${(user.name || user.email).split(/[ @]/)[0]}` : "Sign up / Log in"}</span>
                </button>
                {user && (
                  <ul className="dropdown-menu dropdown-menu-end account-menu" aria-labelledby="accountButton">
                    <li><span className="dropdown-header">Signed in as</span></li>
                    <li><span className="dropdown-item-text">{user.email}</span></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><a className="dropdown-item" href={signOutUrl}><i className="bi bi-box-arrow-right me-2" aria-hidden="true" />Sign out</a></li>
                  </ul>
                )}
              </div>
              <button className="btn cart-button" type="button" data-bs-toggle="offcanvas" data-bs-target="#cartDrawer" aria-controls="cartDrawer" aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}>
                <i className="bi bi-bag" aria-hidden="true" /><span>Cart</span><span className="cart-count" aria-live="polite">{count}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default function Storefront() {
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const [session, setSession] = useState(initialSession);
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [notice, setNotice] = useState({ text: "", icon: "bi-check-lg" });
  const toast = useRef<HTMLDivElement>(null);
  // External tool calls can update the cart before React renders again.
  const latestEntries = useRef<CartEntry[] | null>(null);
  const catalog = useRef(fallbackProducts);
  const cart = calculateCart(entries, products);

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    request<{ products: Product[] }>("/api/backend/products", options)
      .then(({ products }) => {
        if (!Array.isArray(products) || !products.length) throw new Error("No products are available.");
        if (controller.signal.aborted) return;
        catalog.current = products;
        setProducts(products);
      })
      .catch((error: Error) => {
        if (!controller.signal.aborted) setCatalogError(`${error.message} Showing the built-in catalog until the backend is available.`);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setEntries(latestEntries.current ??= readCart());
          setLoading(false);
        }
      });
    request<Session>("/api/session", options)
      .then((result) => { if (!controller.signal.aborted) setSession(result); })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const commitCart = useCallback((nextEntries: CartEntry[]) => {
    latestEntries.current = nextEntries;
    setEntries(nextEntries);
    try {
      if (nextEntries.length) localStorage.setItem(cartStorageKey, JSON.stringify(nextEntries));
      else localStorage.removeItem(cartStorageKey);
    } catch {
      // The cart remains usable when browser storage is unavailable.
    }
    return calculateCart(nextEntries, catalog.current);
  }, []);

  const changeQuantity = useCallback((id: string, amount: number, increment = false) => {
    const product = catalog.current.find((product) => product.id === id);
    if (!product) throw new Error("Unknown product.");
    if (!Number.isInteger(amount) || amount < 0 || amount > 20) throw new Error("Quantity must be between 0 and 20.");
    const current = latestEntries.current ?? readCart();
    const existing = current.find((entry) => entry.id === id);
    const quantity = Math.min(20, amount + (increment ? existing?.quantity ?? 0 : 0));
    const nextEntries = quantity === 0
      ? current.filter((entry) => entry.id !== id)
      : existing
        ? current.map((entry) => entry.id === id ? { id, quantity } : entry)
        : [...current, { id, quantity }];
    const nextCart = commitCart(nextEntries);
    setNotice({
      text: increment ? `${product.name} added to your cart.` : quantity ? `Quantity updated to ${quantity}.` : `${product.name} removed.`,
      icon: quantity ? "bi-check-lg" : "bi-trash3",
    });
    return nextCart;
  }, [commitCart]);

  useEffect(() => {
    if (loading) return;
    return registerStoreTools(products, {
      read: () => calculateCart(latestEntries.current ?? [], catalog.current),
      change: changeQuantity,
      checkout: () => openCheckout(calculateCart(latestEntries.current ?? [], catalog.current)),
    });
  }, [changeQuantity, loading, products]);

  useEffect(() => {
    if (notice.text && toast.current) getBootstrap()?.Toast.getOrCreateInstance(toast.current, { delay: 2600 }).show();
  }, [notice]);

  function orderPlaced(items: Cart["items"]) {
    const purchased = new Map(items.map(({ id, quantity }) => [id, quantity]));
    commitCart((latestEntries.current ?? []).flatMap(({ id, quantity }) => {
      const remaining = quantity - (purchased.get(id) ?? 0);
      return remaining > 0 ? [{ id, quantity: remaining }] : [];
    }));
  }

  return (
    <>
      <Script src="/vendor/bootstrap/bootstrap.bundle.min.js" />
      <a className="skip-link" href="#shop">Skip to products</a>
      <StoreHeader session={session} count={cart.itemCount} />
      <main id="main-content">
        <Hero />
        <Catalog products={products} loading={loading} error={catalogError} onAdd={(id) => changeQuantity(id, 1, true)} />
        <StoreBenefits />
      </main>
      <StoreFooter />
      <CartDrawer cart={cart} onChange={changeQuantity} onCheckout={() => openCheckout(cart)} />
      <AccountModal signInUrl={session.signInUrl} />
      <Checkout cart={cart} user={session.user} onOrderPlaced={orderPlaced} />
      <div className="toast-container position-fixed top-0 end-0 p-3">
        <div ref={toast} className="toast store-toast" role="status" aria-live="polite" aria-atomic="true">
          <div className="toast-body">
            <span className="toast-icon"><i className={`bi ${notice.icon}`} aria-hidden="true" /></span>
            <span>{notice.text}</span>
            <button type="button" className="btn-close ms-auto" data-bs-dismiss="toast" aria-label="Close notification" />
          </div>
        </div>
      </div>
    </>
  );
}
