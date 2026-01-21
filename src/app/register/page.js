import RegisterClient from "./RegisterClient";
import { SITE_NAME } from "@/config/site";

export const metadata = {
  title: `Register | ${SITE_NAME}`,
  description: `Create your ${SITE_NAME} account to checkout faster, track orders, and enjoy a personalized shopping experience.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return <RegisterClient />;
}
