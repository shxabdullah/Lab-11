/* eslint-disable @next/next/no-css-tags -- Load the checked-in public stylesheets in cascade order. */

import Storefront from "./storefront";

export default function StorePage() {
  return (
    <>
      <link rel="stylesheet" href="/vendor/bootstrap/bootstrap.min.css" precedence="bootstrap" />
      <link rel="stylesheet" href="/vendor/bootstrap-icons/font/bootstrap-icons.min.css" precedence="icons" />
      <link rel="stylesheet" href="/assets/styles.css" precedence="store" />
      <Storefront />
    </>
  );
}
