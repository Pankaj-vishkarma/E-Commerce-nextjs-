import OrdersClient from "./OrdersClient";
import { SITE_NAME } from "@/config/site";

export const metadata = {
  title: `My Orders | ${SITE_NAME}`,
  description: `View your order history at ${SITE_NAME}. Track your past orders and purchase details.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function OrdersPage() {
  return <OrdersClient />;
}
