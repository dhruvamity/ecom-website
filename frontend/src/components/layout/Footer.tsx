import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full px-margin-desktop bg-surface-container-highest dark:bg-surface-dim border-t border-outline-variant py-12 mt-12">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="font-display-lg text-display-lg text-secondary italic">Dhenuh</div>
          <p className="font-body-md text-on-surface-variant">Purity of traditional Ayurvedic wellness.</p>
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-8">
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-title-md" href="/privacy">Privacy</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-title-md" href="/terms">Terms</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-title-md" href="/shipping">Shipping</Link>
          <Link className="text-on-surface-variant hover:text-primary transition-colors font-title-md" href="/contact">Contact Us</Link>
        </div>
      </div>
      <div className="max-w-container-max mx-auto mt-12 pt-6 border-t border-outline-variant/30 flex justify-between items-center flex-col md:flex-row gap-4">
        <p className="font-body-md text-sm text-on-surface-variant">© 2026 Dhenuh Cow Ghee. All rights reserved.</p>
        <div className="flex gap-4">
          <a className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors" href="#">
            <span className="material-symbols-outlined">share</span>
          </a>
          <a className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-colors" href="mailto:support@dhenuh.com">
            <span className="material-symbols-outlined">mail</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
