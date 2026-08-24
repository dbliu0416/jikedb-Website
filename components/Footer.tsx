export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-secondary">
            © 2026-{new Date().getFullYear()} db All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}