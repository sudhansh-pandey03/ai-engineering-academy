"use client";

import { Button, ButtonLink } from "@/components/ui/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PageContainer className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-4 max-w-md text-mist-300">This page failed to render. Your progress is stored separately and is not affected.</p>
      <div className="mt-8 flex gap-3">
        <Button onClick={reset}>Try again</Button>
        <ButtonLink href="/roadmap" variant="secondary">
          Roadmap
        </ButtonLink>
      </div>
    </PageContainer>
  );
}
