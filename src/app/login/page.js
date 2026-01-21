import LoginClient from "./LoginClient";
import { SITE_NAME } from "@/config/site";

export const metadata = {
  title: `Login | ${SITE_NAME}`,
  description: `Login to your ${SITE_NAME} account to manage orders, checkout faster, and enjoy a personalized shopping experience.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return <LoginClient />;
}
