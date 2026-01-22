import { qdrant } from "./qdrant.js";
import { createEmbedding } from "./embeddings.js";

export async function semanticSearch(question, collection) {
  const vector = await createEmbedding(question);
  const results = await qdrant.search(collection, {
    vector,
    limit: 5
  });
  return results.map(r => r.payload.raw);
}
