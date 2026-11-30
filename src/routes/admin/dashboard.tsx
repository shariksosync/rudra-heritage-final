import { createFileRoute } from "@tanstack/react-router";
import { RudraApp } from "@/components/RudraApp.jsx";
import { createPageMeta } from "@/lib/page-meta.js";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({
    meta: createPageMeta(
      "Studio Overview | Rudra Arts And Handicrafts",
      "View atelier portfolio metrics, works per collection, client inquiries, and studio settings.",
    ),
  }),
  component: RudraApp,
});
