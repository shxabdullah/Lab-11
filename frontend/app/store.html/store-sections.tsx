/* eslint-disable @next/next/no-img-element */

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="heroTitle">
      <div className="container-xl">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 hero-copy">
            <span className="eyebrow">The everyday edit / 2026</span>
            <h1 id="heroTitle">Useful things.<br /><em>Better looking.</em></h1>
            <p>Considered essentials for moving, making, and living well—picked for good design and built for repeat use.</p>
            <div className="d-flex flex-wrap gap-3 align-items-center hero-actions">
              <a className="btn btn-primary btn-lg" href="#shop">Shop the edit <i className="bi bi-arrow-down-right ms-1" aria-hidden="true"></i></a>
              <span className="hero-note"><i className="bi bi-box-seam me-1" aria-hidden="true"></i> Free shipping over $75</span>
            </div>
            <div className="hero-proof" aria-label="Store rating and return policy">
              <div><strong>4.9</strong><span><i className="bi bi-star-fill" aria-hidden="true"></i> average rating</span></div>
              <div><strong>30</strong><span>day returns</span></div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="hero-media">
              <img src="/assets/hero-collection.png" alt="Blue headphones, apricot bottle, cream backpack, and white sneaker arranged on studio plinths" width="1536" height="1024" fetchPriority="high" />
              <span className="hero-index">EDIT<br />01—04</span>
              <span className="hero-sticker"><i className="bi bi-arrow-up-right" aria-hidden="true"></i> New<br />daily<br />favorites</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StoreBenefits() {
  return (
    <>
      <section className="promise-strip" id="promise" aria-label="Store benefits">
        <div className="container-xl">
          <div className="row g-0">
            <div className="col-md-4 promise-item"><i className="bi bi-truck" aria-hidden="true"></i><div><strong>Free over $75</strong><span>Tracked shipping, on us</span></div></div>
            <div className="col-md-4 promise-item"><i className="bi bi-arrow-counterclockwise" aria-hidden="true"></i><div><strong>30-day returns</strong><span>Plenty of time to decide</span></div></div>
            <div className="col-md-4 promise-item"><i className="bi bi-shield-check" aria-hidden="true"></i><div><strong>1-year guarantee</strong><span>We stand behind every object</span></div></div>
          </div>
        </div>
      </section>

      <section className="reviews-section" id="reviews" aria-labelledby="reviewsTitle">
        <div className="container-xl">
          <div className="row g-5 align-items-end reviews-intro">
            <div className="col-lg-7">
              <span className="eyebrow">Notes from real routines</span>
              <h2 id="reviewsTitle">Already part of<br /><em>the everyday.</em></h2>
            </div>
            <div className="col-lg-5">
              <p>What matters most is how these pieces hold up after the unboxing. Here’s what customers say once they’ve lived with them.</p>
            </div>
          </div>

          <div className="row g-4 mt-3">
            <div className="col-lg-4">
              <article className="review-card review-featured">
                <div className="review-stars" aria-label="5 out of 5 stars"><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i></div>
                <blockquote>“The headphones feel considered in every detail. I wear them through a full workday and forget they’re there.”</blockquote>
                <div className="reviewer"><span className="reviewer-avatar">MK</span><div><strong>Maya K.</strong><span>Arc Headphones · Verified buyer</span></div></div>
              </article>
            </div>
            <div className="col-lg-4">
              <article className="review-card">
                <div className="review-stars" aria-label="5 out of 5 stars"><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i></div>
                <blockquote>“The Field Pack is compact without feeling small. Laptop, lunch, and gym layer all fit without the bulk.”</blockquote>
                <div className="reviewer"><span className="reviewer-avatar">AR</span><div><strong>Alex R.</strong><span>Field Pack · Verified buyer</span></div></div>
              </article>
            </div>
            <div className="col-lg-4">
              <article className="review-card">
                <div className="review-stars" aria-label="5 out of 5 stars"><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i><i className="bi bi-star-fill" aria-hidden="true"></i></div>
                <blockquote>“My Day Bottle still looks new after months in my tote. The apricot color is even better in person.”</blockquote>
                <div className="reviewer"><span className="reviewer-avatar">JS</span><div><strong>Jordan S.</strong><span>Day Bottle · Verified buyer</span></div></div>
              </article>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

export function StoreFooter() {
  return (
    <footer className="site-footer">
      <div className="container-xl">
        <div className="footer-main d-flex flex-column flex-md-row justify-content-between gap-4">
          <div><a className="footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">N</span><span>North &amp; Pine</span></a><p>Everyday objects, edited with care.</p></div>
          <div className="footer-links"><a href="#shop">Shop</a><a href="#reviews">Reviews</a><button type="button" data-bs-toggle="modal" data-bs-target="#authModal">Create account</button></div>
        </div>
        <div className="footer-bottom d-flex flex-column flex-sm-row justify-content-between gap-2"><span>© 2026 North &amp; Pine</span><span>Demo storefront · No real payments are processed</span></div>
      </div>
    </footer>
  );
}

export function AccountModal({ signInUrl }: { signInUrl: string }) {
  return (
    <div className="modal fade auth-modal" id="authModal" tabIndex={-1} aria-labelledby="authModalTitle" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header border-0 pb-0"><span className="modal-brand"><span className="brand-mark" aria-hidden="true">N</span></span><button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>
          <div className="modal-body">
            <span className="eyebrow">Your persistent account</span>
            <h2 className="modal-title" id="authModalTitle">One account. Every device.</h2>
            <p className="auth-intro">Sign up or log in with ChatGPT to prefill your checkout details.</p>
            <a className="btn btn-primary btn-lg w-100" id="signInLink" href={signInUrl} target="_top"><i className="bi bi-person-check me-2" aria-hidden="true"></i>Sign up or log in</a>
            <div className="demo-payment-note mt-3"><i className="bi bi-database-check" aria-hidden="true"></i><span>Your cart is saved in this browser.</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
