import Link from 'next/link';
import { ArrowRight } from '@/components/icons';

export default function NotFound() {
  return (
    <section className="nf">
      <div className="wrap">
        <p className="nf__mark">Error 404 &bull; Sindri, Jharkhand</p>
        <h1 className="nf__title">
          This page never made it to the <em>exam hall.</em>
        </h1>
        <p className="nf__copy">
          The link is old, or the address has a typo. The teachers, the form and the answers parents ask for
          are all on the home page.
        </p>
        <div className="nf__actions">
          <Link href="/" className="btn btn--ink">
            Back to the home page
            <ArrowRight />
          </Link>
          <Link href="/#book" className="btn btn--outline">
            Book a free demo
          </Link>
        </div>
      </div>
    </section>
  );
}
