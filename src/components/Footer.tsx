import ScrollToTopLink from "@/components/ScrollToTopLink";

export default function Footer() {
  return (
    <footer className="footer-shell border-t border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="max-w-[1160px] mx-auto px-6 pt-10 pb-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[var(--color-text-muted)] text-[0.85rem]">
        <p>&copy; 2026 Jm Laster D. Minguito. All rights reserved.</p>
        <ScrollToTopLink className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors no-underline font-medium">
          Back to top ↑
        </ScrollToTopLink>
      </div>
      <div className="footer-wordmark-wrap" aria-hidden="true">
        <span className="footer-wordmark">JemsDev</span>
      </div>
    </footer>
  );
}
