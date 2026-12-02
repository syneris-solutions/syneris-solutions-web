import Link from "next/link";
import Icon from "./components/ui-icon";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-code">404</span>
        <div className="eyebrow"><span />PAGE NOT FOUND</div>
        <h1>Looks like this page took a different route.</h1>
        <p>The page may have moved, or the address may be incorrect. Let’s get you back on track.</p>
        <div className="not-found-actions">
          <Link className="button button-primary" href="/">Back to home <Icon name="arrow" size={17} /></Link>
          <Link className="text-link" href="/contact-us">Contact our team <span>→</span></Link>
        </div>
      </div>
    </main>
  );
}
