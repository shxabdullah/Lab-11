import type { ChangeEvent } from "react";

function formatPaymentInput(event: ChangeEvent<HTMLInputElement>) {
  const input = event.currentTarget;
  const digits = input.value.replace(/\D/g, "");
  if (input.id === "cardNumber") {
    input.value = digits.slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  } else if (input.id === "cardExpiry" && digits.length > 2) {
    input.value = digits.slice(0, 2) + "/" + digits.slice(2, 4);
  } else {
    input.value = digits.slice(0, 4);
  }
}

export function CheckoutFields({ checkoutEmail, firstName, lastName, submitting }: { checkoutEmail: string; firstName: string; lastName: string; submitting: boolean }) {
  return (
    <div className="col-lg-7 checkout-fields">
      <div className="checkout-section">
        <div className="checkout-section-title"><span>01</span><h3>Contact</h3></div>
        <div className="form-floating"><input type="email" className="form-control" name="checkoutEmail" id="checkoutEmail" defaultValue={checkoutEmail} placeholder="you@example.com" autoComplete="email" required /><label htmlFor="checkoutEmail">Email for your receipt</label><div className="invalid-feedback">Enter a valid email address.</div></div>
      </div>
      <div className="checkout-section">
        <div className="checkout-section-title"><span>02</span><h3>Shipping</h3></div>
        <div className="row g-3">
          <div className="col-sm-6"><div className="form-floating"><input type="text" className="form-control" name="firstName" id="firstName" defaultValue={firstName} placeholder="First name" autoComplete="given-name" required /><label htmlFor="firstName">First name</label><div className="invalid-feedback">Required.</div></div></div>
          <div className="col-sm-6"><div className="form-floating"><input type="text" className="form-control" name="lastName" id="lastName" defaultValue={lastName} placeholder="Last name" autoComplete="family-name" required /><label htmlFor="lastName">Last name</label><div className="invalid-feedback">Required.</div></div></div>
          <div className="col-12"><div className="form-floating"><input type="text" className="form-control" name="address" id="address" placeholder="Street address" autoComplete="street-address" required /><label htmlFor="address">Street address</label><div className="invalid-feedback">Enter a delivery address.</div></div></div>
          <div className="col-sm-5"><div className="form-floating"><input type="text" className="form-control" name="city" id="city" placeholder="City" autoComplete="address-level2" required /><label htmlFor="city">City</label><div className="invalid-feedback">Required.</div></div></div>
          <div className="col-sm-4"><div className="form-floating"><select className="form-select" id="country" name="country" defaultValue="" autoComplete="country-name" required><option value="" disabled>Select</option><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option><option>Pakistan</option><option>Other</option></select><label htmlFor="country">Country</label><div className="invalid-feedback">Choose a country.</div></div></div>
          <div className="col-sm-3"><div className="form-floating"><input type="text" className="form-control" name="postalCode" id="postalCode" placeholder="Postal code" autoComplete="postal-code" required /><label htmlFor="postalCode">Postal code</label><div className="invalid-feedback">Required.</div></div></div>
        </div>
      </div>
      <div className="checkout-section">
        <div className="checkout-section-title"><span>03</span><h3>Payment</h3></div>
        <div className="demo-payment-note"><i className="bi bi-info-circle" aria-hidden="true"></i><span>Use sample details such as 4242 4242 4242 4242, 12/30, and 123.</span></div>
        <div className="row g-3">
          <div className="col-12"><div className="form-floating"><input type="text" className="form-control" name="cardNumber" id="cardNumber" onChange={formatPaymentInput} placeholder="Card number" inputMode="numeric" autoComplete="off" maxLength={19} pattern={"[0-9 ]{19}"} required /><label htmlFor="cardNumber">Card number</label><div className="invalid-feedback">Enter 16 digits.</div></div></div>
          <div className="col-sm-6"><div className="form-floating"><input type="text" className="form-control" name="cardName" id="cardName" placeholder="Name on card" autoComplete="off" required /><label htmlFor="cardName">Name on card</label><div className="invalid-feedback">Required.</div></div></div>
          <div className="col-7 col-sm-3"><div className="form-floating"><input type="text" className="form-control" name="cardExpiry" id="cardExpiry" onChange={formatPaymentInput} placeholder="MM/YY" inputMode="numeric" autoComplete="off" maxLength={5} pattern={"(0[1-9]|1[0-2])/[0-9]{2}"} required /><label htmlFor="cardExpiry">MM/YY</label><div className="invalid-feedback">Use MM/YY.</div></div></div>
          <div className="col-5 col-sm-3"><div className="form-floating"><input type="text" className="form-control" name="cardCvc" id="cardCvc" onChange={formatPaymentInput} placeholder="CVC" inputMode="numeric" autoComplete="off" maxLength={4} pattern={"[0-9]{3,4}"} required /><label htmlFor="cardCvc">CVC</label><div className="invalid-feedback">3–4 digits.</div></div></div>
        </div>
      </div>
      <button className="btn btn-primary btn-lg w-100 place-order-button" type="submit" disabled={submitting}>
        {submitting ? "Saving order…" : "Place demo order"}
      </button>
    </div>
  );
}
