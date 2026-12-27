"use client";

import { cn } from "cn";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFish } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const Header: React.FC = () => {
  return (
    <header className="bg-slate-800 py-3">
      <div
        className={cn(
          "mx-4 max-w-4xl md:mx-auto",
          "flex items-center justify-between",
          "font-bold text-white",
        )}
      >
        <Link href="/" className="text-xl">
          <FontAwesomeIcon icon={faFish} className="mr-2" />
          My Blog
        </Link>

        <nav className="flex gap-5 text-sm">
          <Link href="/">Home</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/about">About</Link>
          <Link href="/admin/posts">Admin</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
