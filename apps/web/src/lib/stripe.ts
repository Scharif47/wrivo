import Stripe from "stripe";

let _client: Stripe | null = null;

export function stripe(): Stripe {
  if (!_client) {
    _client = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2026-04-22.dahlia",
    });
  }
  return _client;
}
