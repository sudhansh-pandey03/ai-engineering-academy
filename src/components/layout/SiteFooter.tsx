import Link from "next/link";
import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { PageContainer } from "./PageContainer";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/[0.06] py-10">
      <PageContainer className="flex flex-col gap-6 text-sm text-mist-400 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark className="size-6" />
          <p>{siteConfig.name}: free, open and login-free. Progress is saved only in this browser.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {footerNavigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-mist-100">
              {item.label}
            </Link>
          ))}
        </nav>
      </PageContainer>
    </footer>
  );
}
