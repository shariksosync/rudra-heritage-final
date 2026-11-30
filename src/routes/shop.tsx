import { createFileRoute } from "@tanstack/react-router";
import { RudraApp } from "@/components/RudraApp.jsx";
import { createPageMeta } from "@/lib/page-meta.js";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: createPageMeta(
      "Portfolio | Rudra Arts And Handicrafts",
      "Explore Chhatrapati Shivaji Maharaj statues, historical replicas, Maratha weaponry, mural frames, and handcrafted sculptures.",
    ),
  }),
  component: RudraApp,
});
