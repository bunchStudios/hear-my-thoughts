/**
 * STORE_OPEN turns on checkout and the newsletter form.
 * Off on the live domain until Razorpay (and an email list) are connected, so no visitor can place an order that doesn't exist.
 * Set NEXT_PUBLIC_STORE_OPEN=true on preview deployments to test the flow.
 */
export const STORE_OPEN = process.env.NEXT_PUBLIC_STORE_OPEN === "true"
