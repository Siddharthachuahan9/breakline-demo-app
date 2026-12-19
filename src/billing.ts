import Stripe from "stripe";
import axios from "axios";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export async function chargeCustomer(amount: number, source: string) {
  // Legacy Stripe Charges API (/v1/charges) — requires PaymentIntents migration
  return stripe.charges.create({
    amount,
    currency: "usd",
    source,
    description: "Monthly SaaS subscription",
  });
}

export async function fetchExchangeRate() {
  const res = await axios.get("https://api.exchangerate-api.com/v4/latest/USD");
  return res.data;
}
