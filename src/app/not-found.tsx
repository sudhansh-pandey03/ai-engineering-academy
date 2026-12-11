import { Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export default function NotFound() {
  return (
    <PageContainer className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <Compass className="size-12 text-cyan-300" aria-hidden />
      <p className="mt-6 font-mono text-sm text-mist-400">404</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">This page isn&apos;t on the roadmap</h1>
      <p className="mt-4 max-w-md text-mist-300">The link may be outdated, or the lesson was renamed. Your progress is safe.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/roadmap">Open the roadmap</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Go home
        </ButtonLink>
      </div>
    </PageContainer>
  );
}
