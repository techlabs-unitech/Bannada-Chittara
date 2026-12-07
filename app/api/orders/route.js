import { NextResponse } from "next/server";
import { bySlug } from "@/lib/products";
// DEMO STUB. In the real build:
// 1. re-price items from the database (never trust client prices)  2. check stock
// 3. create the order row (status "pending")  4. create a Razorpay order and return its id
// 5. verify the payment signature in a webhook, then mark the order "paid".
export async function POST(req) {
  const { customer, items } = await req.json();
  if (!customer?.name || !customer?.email || !items?.length) return NextResponse.json({ error: "Invalid order" }, { status: 400 });
  const total = items.reduce((s, i) => s + (bySlug(i.slug)?.price || 0) * i.qty, 0);
  return NextResponse.json({ id: "BC-" + Date.now().toString(36).toUpperCase(), status: "pending", total });
}
