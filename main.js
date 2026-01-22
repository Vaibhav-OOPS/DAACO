// ==============================
// Imports – CMMS APIs
// ==============================
import {
  getOpenWorkRequests,
  getWorkRequestById
} from "./api/workRequests.js";

import {
  getWorkOrdersByDueDate,
  getWorkOrderById
} from "./api/workOrders.js";

// ==============================
// Imports – Vector DB (Qdrant)
// ==============================
import { setupCollections } from "./vector/setup.js";
import {
  indexWorkRequests,
  indexWorkOrders
} from "./vector/indexer.js";

// ==============================
// Main Runner
// ==============================
const run = async () => {
  try {
    console.log("🚀 Starting CMMS → Vector pipeline\n");

    // ------------------------------
    // 1️⃣ FETCH OPEN WORK REQUESTS
    // ------------------------------
    console.log("🔹 Fetching OPEN Work Requests...");
    const workRequests = await getOpenWorkRequests();
    console.log(`✅ Found ${workRequests.length} work requests`);

    if (workRequests.length > 0) {
      const wrId = workRequests[0].id;
      const wrDetails = await getWorkRequestById(wrId);
      console.log("📄 Sample Work Request Details:", wrDetails);
    }

    // ------------------------------
    // 2️⃣ FETCH WORK ORDERS
    // ------------------------------
    console.log("\n🔹 Fetching Work Orders by Due Date...");
    const workOrders = await getWorkOrdersByDueDate();
    console.log(`✅ Found ${workOrders.length} work orders`);

    if (workOrders.length > 0) {
      const woId = workOrders[0].id;
      const woDetails = await getWorkOrderById(woId);
      console.log("📄 Sample Work Order Details:", woDetails);
    }

    // ------------------------------
    // 3️⃣ SETUP VECTOR COLLECTIONS
    // ------------------------------
    console.log("\n🧠 Setting up Qdrant collections...");
    await setupCollections();
    console.log("✅ Qdrant collections ready");

    // ------------------------------
    // 4️⃣ INDEX DATA INTO VECTOR DB
    // ------------------------------
    console.log("\n📥 Indexing Work Requests into Vector DB...");
    await indexWorkRequests(workRequests);
    console.log("✅ Work Requests indexed");

    console.log("\n📥 Indexing Work Orders into Vector DB...");
    await indexWorkOrders(workOrders);
    console.log("✅ Work Orders indexed");

    console.log("\n🎉 PIPELINE COMPLETED SUCCESSFULLY");

  } catch (error) {
    console.error(
      "❌ Error:",
      error.response?.data || error.message
    );
  }
};

// ==============================
// Execute
// ==============================
run();
