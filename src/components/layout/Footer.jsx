import Link from "next/link";
import { SITE_NAME } from "@/config/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* LEFT */}
        <div>
          <p>
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
          <p>Premium products. Trusted delivery.</p>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", gap: "20px" }}>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
