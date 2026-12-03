/**
 * Payment layer: the ONLY file the UI talks to for taking a gift.
 *
 * Status: no live gateway is wired yet. `startDonation` returns
 * `coming-soon` and the donate modal shows placeholder details.
 *
 * To plug in Razorpay Checkout later:
 *  1. Add RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET (server) and
 *     NEXT_PUBLIC_RAZORPAY_KEY_ID (client) as Vercel env vars. Never commit keys.
 *  2. Implement the order creation in app/api/create-order/route.ts.
 *  3. Set PAYMENTS_ENABLED = true and fill in the `TODO(razorpay)` block below.
 *  4. Verify the payment signature server-side, then redirect to /donate/thank-you.
 *  For monthly gifts use Razorpay Subscriptions (plan + subscription) instead of an order.
 */

export type Frequency = "once" | "monthly";

export interface DonationRequest {
  /** Amount in whole rupees */
  amount: number;
  frequency: Frequency;
}

export type PaymentResult =
  | { status: "coming-soon" }
  | { status: "redirect"; url: string }
  | { status: "error"; message: string };

export const PAYMENTS_ENABLED = false;

export async function startDonation(req: DonationRequest): Promise<PaymentResult> {
  if (!PAYMENTS_ENABLED) return { status: "coming-soon" };

  // TODO(razorpay):
  // const res = await fetch("/api/create-order", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(req),
  // });
  // if (!res.ok) return { status: "error", message: "Could not start payment." };
  // const order = await res.json(); // { orderId, amount, currency, keyId }
  // await loadScript("https://checkout.razorpay.com/v1/checkout.js");
  // new window.Razorpay({
  //   key: order.keyId,
  //   order_id: order.orderId,
  //   name: "Deepshikha",
  //   handler: () => (window.location.href = "/donate/thank-you"),
  // }).open();
  void req;
  return { status: "error", message: "Payments are not configured." };
}

/** Whole-rupee formatter using Indian digit grouping. */
export function formatRupees(amount: number): string {
  return "₹" + new Intl.NumberFormat("en-IN").format(amount);
}
