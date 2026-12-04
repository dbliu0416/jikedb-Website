"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
  { name: "首页", path: "/" },
  { name: "博客", path: "/blog" },
  { name: "工具", path: "/tools" },
  { name: "AI", path: "/ai" },
  { name: "娱乐", path: "/entertainment" },
  { name: "关于", path: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-surface">
		<div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-2 px-6 sm:gap-4">
		
			{/* 左侧logo */}
			<Link href="/" className="flex shrink-0 items-center">
				<Image src="/jikedb_logo_1.png" alt="JIKE Logo" width={100} height={40} />
			</Link>
		
			{/* 右侧导航 */}
			<div className="no-scrollbar flex min-w-0 items-center gap-0.5 overflow-x-auto sm:gap-1">
				{navItems.map((item) => (
					<Link key={item.path} href={item.path}
						className={`nav-link whitespace-nowrap ${
						pathname === item.path || pathname.startsWith(item.path + "/")
						? "nav-link-active"
						: ""
						}`}
					>
						{item.name}
					</Link>
				))}
			</div>
		</div>
    </nav>
  );
}
