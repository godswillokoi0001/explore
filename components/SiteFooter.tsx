import Link from 'next/link';

export function SiteFooter({ expanded = false }: { expanded?: boolean }) {
  if (expanded) {
    return (
      <footer className="bg-surface border-t border-outline-subtle py-gutter-2xl">
        <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <div className="inline-flex items-center gap-gutter-xs">
                <span className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight">
                  testpoint
                </span>
                <span className="w-2 h-2 rounded-full bg-accent inline-block" aria-hidden="true" />
              </div>
              <p className="font-body text-body-md text-on-surface-muted">
                Testpoint Information Technologies — Equipment you can buy. Convenience you can
                count on.
              </p>
            </div>
            <nav
              className="flex flex-wrap gap-gutter-lg font-label text-label-sm uppercase tracking-wider text-on-surface-muted"
              aria-label="Footer navigation"
            >
              <Link href="/" className="hover:text-on-surface transition-colors">
                Home
              </Link>
              <Link href="/shop" className="hover:text-on-surface transition-colors">
                Shop
              </Link>
              <Link href="/cart" className="hover:text-on-surface transition-colors">
                Cart
              </Link>
              <Link href="/installation" className="hover:text-on-surface transition-colors">
                Installation
              </Link>
              <Link href="/track-order" className="hover:text-on-surface transition-colors">
                Track Order
              </Link>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Contact
              </Link>
            </nav>
          </div>
          <div className="border-t border-outline-subtle pt-gutter-lg flex flex-col md:flex-row justify-between gap-gutter-md font-mono text-mono-sm text-on-surface-muted">
            <span>
              Balt-More Plaza, Plot 1045, Aroa N World Bank, Federal Secretariat Road, Owerri, Imo State
            </span>
            <span>08085024620 · 08166771060</span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-surface border-t border-outline-subtle py-gutter-2xl">
      <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin flex flex-col md:flex-row justify-between gap-gutter-md font-mono text-mono-sm text-on-surface-muted">
        <span>Balt-More Plaza, Plot 1045, Aroa N World Bank, Owerri, Imo State</span>
        <span>08085024620 · 08166771060</span>
      </div>
    </footer>
  );
}
