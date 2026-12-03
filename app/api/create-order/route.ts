import { NextResponse } from "next/server";

/**
 * STUB: creates a payment order.
 * TODO(razorpay): create an order (or subscription for monthly gifts) with the
 * Razorpay Orders API using RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET from the
 * environment, and return { orderId, amount, currency, keyId }.
 * No keys are committed to this repository.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { amount, frequency } = (body ?? {}) as {
    amount?: unknown;
    frequency?: unknown;
  };
  if (
    typeof amount !== "number" ||
    !Number.isInteger(amount) ||
    amount < 1 ||
    amount > 1_000_000
  ) {
    return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
  }
  if (frequency !== "once" && frequency !== "monthly") {
    return NextResponse.json({ error: "Invalid frequency" }, { status: 400 });
  }

  return NextResponse.json(
    { error: "Payments are not configured yet." },
    { status: 501 },
  );
}
