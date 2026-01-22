import axios from "axios";
import { config } from "../config/config.js";
import { authConfig } from "./auth.js";

// A. Get Work Orders by Due Date (FILTER API)
export const getWorkOrdersByDueDate = async () => {
  const url = `${config.baseURL}/api/v2/workOrders/filter`;

  const payload = {
    filterData: [
      {
        name: "due",
        condition: "equal",
        type: "date",
        value: {
          fromDate: 1767205800000,
          toDate: 1768933799999,
        },
      },
    ],
    view: "all",
  };

  const response = await axios.post(url, payload, authConfig);
  return response.data;
};

// B. Get Work Order by ID
export const getWorkOrderById = async (workId) => {
  const url = `${config.baseURL}/api/v3/workOrders/${workId}`;
  const response = await axios.get(url, authConfig);
  return response.data;
};
