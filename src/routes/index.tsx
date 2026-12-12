import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/rotation/shell";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <Shell />;
}
