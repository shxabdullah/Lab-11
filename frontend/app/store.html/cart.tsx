/* eslint-disable @next/next/no-img-element */

import { freeShippingThreshold, money, type Cart } from "./store-data";

export function CartTotals({ cart, checkout = false }: { cart: Cart; checkout?: boolean }) {
  return (
    <div className={checkout ? "checkout-total-lines" : "cart-totals"}>
      <div><span>Subtotal</span><strong>{money(cart.subtotalCents)}</strong></div>
      <div><span>Shipping</span><strong>{cart.subtotalCents > 0 && cart.shippingCents === 0 ? "Free" : money(cart.shippingCents)}</strong></div>
      <div><span>Estimated tax</span><strong>{money(cart.taxCents)}</strong></div>
      <div className={checkout ? "checkout-grand-total" : "cart-total"}><span>Total</span><strong>{money(cart.totalCents)}</strong></div>
    </div>
  );
}

function CartItem({ item, onChange }: { item: Cart["items"][number]; onChange: (id: string, quantity: number) => void }) {
  return (
    <article className="cart-item">
      <div className="cart-item-image"><img src={item.image} alt="" width="88" height="88" /></div>
      <div className="cart-item-info">
        <h3>{item.name}</h3><span>{item.category}</span>
        <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
          <button type="button" onClick={() => onChange(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name} quantity`}><i className="bi bi-dash" aria-hidden="true" /></button>
          <span aria-live="polite">{item.quantity}</span>
          <button type="button" onClick={() => onChange(item.id, item.quantity + 1)} disabled={item.quantity >= 20} aria-label={`Increase ${item.name} quantity`}><i className="bi bi-plus" aria-hidden="true" /></button>
        </div>
      </div>
      <div className="cart-item-side">
        <strong>{money(item.priceCents * item.quantity)}</strong>
        <button className="remove-item" type="button" onClick={() => onChange(item.id, 0)} aria-label={`Remove ${item.name} from cart`}>Remove</button>
      </div>
    </article>
  );
}

export function CartDrawer({ cart, onChange, onCheckout }: {
  cart: Cart;
  onChange: (id: string, quantity: number) => void;
  onCheckout: () => void;
}) {
  const remaining = Math.max(0, freeShippingThreshold - cart.subtotalCents);
  const progress = Math.min(100, cart.subtotalCents / freeShippingThreshold * 100);
  return (
    <div className="offcanvas offcanvas-end cart-drawer" tabIndex={-1} id="cartDrawer" aria-labelledby="cartDrawerLabel">
      <div className="offcanvas-header">
        <div><span className="eyebrow">Your selection</span><h2 className="offcanvas-title" id="cartDrawerLabel">Shopping cart ({cart.itemCount})</h2></div>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close cart" />
      </div>
      <div className="offcanvas-body d-flex flex-column">
        {cart.items.length === 0 ? (
          <div className="empty-cart text-center">
            <span className="empty-cart-icon"><i className="bi bi-bag" aria-hidden="true" /></span>
            <h3>Your cart is feeling light.</h3>
            <p>Choose an everyday upgrade and it’ll appear here.</p>
            <button className="btn btn-primary" type="button" data-bs-dismiss="offcanvas" onClick={() => document.getElementById("shop")?.scrollIntoView()}>Browse the edit</button>
          </div>
        ) : (
          <div className="d-flex flex-grow-1 flex-column">
            <div className="cart-items">{cart.items.map((item) => <CartItem key={item.id} item={item} onChange={onChange} />)}</div>
            <div className="shipping-progress-wrap mt-auto">
              <div className="d-flex justify-content-between gap-2"><span>{remaining ? `Add ${money(remaining)} for free shipping` : "You unlocked free shipping"}</span><i className="bi bi-truck" aria-hidden="true" /></div>
              <div className="progress" role="progressbar" aria-label="Progress toward free shipping" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
                <div className="progress-bar" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <CartTotals cart={cart} />
            <button className="btn btn-primary btn-lg checkout-button" type="button" onClick={onCheckout}>Checkout securely <i className="bi bi-arrow-right ms-1" aria-hidden="true" /></button>
            <p className="cart-caption"><i className="bi bi-lock me-1" aria-hidden="true" /> Demo checkout. No payment will be charged.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function OrderSummary({ cart }: { cart: Cart }) {
  return (
    <aside className="col-lg-5 checkout-summary" aria-label="Order summary">
      <h3>Order summary</h3>
      <div className="checkout-items">
        {cart.items.map((item) => (
          <div key={item.id} className="checkout-item">
            <div className="checkout-item-image"><img src={item.image} alt="" width="62" height="62" /><span className="checkout-item-qty">{item.quantity}</span></div>
            <div className="checkout-item-info"><strong>{item.name}</strong><span>{item.category}</span></div>
            <strong>{money(item.priceCents * item.quantity)}</strong>
          </div>
        ))}
      </div>
      <CartTotals cart={cart} checkout />
    </aside>
  );
}
