import { createFileRoute } from "@tanstack/react-router";
import { RudraApp } from "@/components/RudraApp.jsx";
import { createPageMeta } from "@/lib/page-meta.js";

export const Route = createFileRoute("/admin/products")({
  head: () => ({
    meta: createPageMeta(
      "Portfolio Works | Rudra Arts Studio",
      "Add, edit, and curate Rudra Arts And Handicrafts handcrafted portfolio works and commissions.",
    ),
  }),
  component: RudraApp,
});
