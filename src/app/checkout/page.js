import CheckoutClient from "./CheckoutClient";
import { SITE_NAME } from "@/config/site";

export const metadata = {
  title: `Checkout | ${SITE_NAME}`,
  description: `Secure checkout at ${SITE_NAME}. Enter your delivery address and complete your order.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
