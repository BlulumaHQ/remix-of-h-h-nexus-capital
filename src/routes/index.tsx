import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/home";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => homeHead("HH Nexus Capital 衡寰資本 | Family office & cultural capital platform, Vancouver"),
  component: Home,
});
