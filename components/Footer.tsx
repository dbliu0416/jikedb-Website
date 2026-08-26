export default function Footer() {
  return (
    <footer className="border-t border-border">
		<div className="max-w-4xl mx-auto px-6 py-8">
			<div className="flex flex-col sm:flex-row items-center gap-1">
				<p className="text-sm text-text-secondary">
					Copyright © 2026-{new Date().getFullYear()}
				</p>
				<p className="text-sm text-text-secondary font-bold">
					jikedb.com
				</p>
				<p className="text-sm text-text-secondary">
					All Rights Reserved.
				</p>
			</div>
		</div>
    </footer>
  );
}