"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function MobileNavigation({ startHref }: { startHref: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-xl text-mist-200 hover:bg-white/5"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass absolute inset-x-3 top-full mt-2 rounded-2xl p-2"
          >
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn("block rounded-xl px-4 py-3 text-sm", pathname.startsWith(item.href) ? "bg-white/5 text-mist-100" : "text-mist-300")}
              >
                {item.label}
              </Link>
            ))}
            <Link href={startHref} className="mt-1 block rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 px-4 py-3 text-center text-sm font-medium text-white">
              Start learning
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
