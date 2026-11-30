import { createFileRoute } from "@tanstack/react-router";
import { RudraApp } from "@/components/RudraApp.jsx";
import { INITIAL_STORE } from "@/data/mock-data.js";
import { createPageMeta } from "@/lib/page-meta.js";

export const Route = createFileRoute("/work/$productId")({
  head: ({ params }) => {
    const piece = INITIAL_STORE.products.find((item) => item.id === params.productId);
    if (!piece) {
      return {
        meta: createPageMeta(
          "Heritage Creation | Rudra Arts And Handicrafts",
          "Explore handcrafted heritage sculptures, replicas, and decor from Rudra Arts And Handicrafts.",
        ),
      };
    }
    return {
      meta: createPageMeta(`${piece.name} | Rudra Arts And Handicrafts`, piece.description),
    };
  },
  component: RudraApp,
});
