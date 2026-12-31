import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-4">
      <h1 className="text-3xl font-bold tracking-tight">Edgeline</h1>
      <p className="text-muted-foreground text-center max-w-md">
        Site is live. Full routes and features are still being loaded into the repo.
      </p>
      <p className="text-sm opacity-60">Picks · Props · Parlays · Trends</p>
    </div>
  );
}
