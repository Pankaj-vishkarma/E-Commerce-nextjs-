import ProfileClient from "./ProfileClient";
import { SITE_NAME } from "@/config/site";

export const metadata = {
  title: `My Profile | ${SITE_NAME}`,
  description: `Manage your profile and orders at ${SITE_NAME}.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProfilePage() {
  return <ProfileClient />;
}
