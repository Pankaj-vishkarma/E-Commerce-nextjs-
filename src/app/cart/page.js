import CartClient from "./CartClient";
import { SITE_NAME, SITE_DESCRIPTION } from "@/config/site";

export const metadata = {
  title: `Cart | ${SITE_NAME}`,
  description: `Review products added to your cart at ${SITE_NAME}. Secure checkout and fast delivery.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartPage() {
  return <CartClient />;
}
