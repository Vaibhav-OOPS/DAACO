import { qdrant } from "./qdrant.js";
import { createEmbedding } from "./embeddings.js";
import { workRequestToText, workOrderToText } from "./normalizer.js";

export async function indexWorkRequests(workRequests) {
  for (const wr of workRequests) {
    const text = workRequestToText(wr);
    const vector = await createEmbedding(text);

    if (vector.length !== 1536) {
      throw new Error(`Embedding size mismatch: ${vector.length}`);
    }

    await qdrant.upsert("work_requests", {
      points: [
        {
          id: wr.id, // ✅ numeric ID
          vector,
          payload: {
            type: "work_request",
            status: wr.status,
            asset: wr.assetName,
            priority: wr.priority,
            raw: wr
          }
        }
      ]
    });
  }
}

export async function indexWorkOrders(workOrders) {
  for (const wo of workOrders) {
    const text = workOrderToText(wo);
    const vector = await createEmbedding(text);

    if (vector.length !== 1536) {
      throw new Error(`Embedding size mismatch: ${vector.length}`);
    }

    await qdrant.upsert("work_orders", {
      points: [
        {
          id: wo.id, // ✅ numeric ID
          vector,
          payload: {
            type: "work_order",
            status: wo.status,
            priority: wo.priority,
            raw: wo
          }
        }
      ]
    });
  }
}
