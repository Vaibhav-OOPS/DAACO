import { qdrant } from "./qdrant.js";

export async function setupCollections() {
  await qdrant.createCollection("work_requests", {
    vectors: { size: 1536, distance: "Cosine" }
  }).catch(() => {});

  await qdrant.createCollection("work_orders", {
    vectors: { size: 1536, distance: "Cosine" }
  }).catch(() => {});
}
