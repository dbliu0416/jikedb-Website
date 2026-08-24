"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
  { name: "首页", path: "/" },
  { name: "博客", path: "/blog" },
  { name: "工具", path: "/tools" },
  { name: "关于", path: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 w-full bg-bg/80 backdrop-blur-md z-50 border-b border-border">
      <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
	  
	    {/* 左侧logo */}
	    <Link href="/" className="font-semibold text-lg tracking-tight">
	      <Image src="/jikedb_logo_1.png" alt="JIKE Logo" width={100} height={40} />
	    </Link>
		
        {/* 右侧导航 */}
        <div className="flex items-center space-x-10">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`text-sm transition-colors ${
                pathname === item.path || pathname.startsWith(item.path + "/")
                  ? "text-text-primary font-medium"
                  : "text-text-secondary hover:text-text-primary"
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