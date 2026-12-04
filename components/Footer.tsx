export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
		<div className="mx-auto max-w-4xl px-6 py-8">
			<div className="flex flex-col items-center gap-1 text-center sm:flex-row sm:justify-center sm:gap-2">
				<p className="text-xs text-text-muted">
					Copyright © 2026-{new Date().getFullYear()}
				</p>
				<p className="text-xs font-medium text-text-secondary">
					jikedb.com
				</p>
				<p className="text-xs text-text-muted">
					All Rights Reserved.
				</p>
			</div>
		</div>
    </footer>
  );
}
