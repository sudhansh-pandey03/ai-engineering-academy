import { getFirstLesson, lessonHref } from "@/lib/lessons/lesson-utils";
import { ButtonLink } from "@/components/ui/Button";
import { PageContainer } from "./PageContainer";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { HeaderProgress } from "./HeaderProgress";
import { MobileNavigation } from "./MobileNavigation";

export function SiteHeader() {
  const startHref = lessonHref(getFirstLesson().slug);
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink-950/70 backdrop-blur-xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink-800 focus:px-3 focus:py-2">
        Skip to content
      </a>
      <PageContainer className="relative flex h-16 items-center justify-between gap-4">
        <Logo />
        <div className="flex items-center gap-2">
          <NavLinks />
          <HeaderProgress />
          <ButtonLink href={startHref} size="sm" className="hidden md:inline-flex">
            Start learning
          </ButtonLink>
          <MobileNavigation startHref={startHref} />
        </div>
      </PageContainer>
    </header>
  );
}
