import axios from "axios";
import { config } from "../config/config.js";
import { authConfig } from "./auth.js";

// A. Get OPEN Work Requests
export const getOpenWorkRequests = async () => {
  const url = `${config.baseURL}/api/v2/workRequests/filter`;

  const payload = {
    filterData: [
      {
        name: "status",
        type: "id",
        value: ["Open"],
        condition: "equal",
      },
    ],
    view: "all",
  };

  const response = await axios.post(url, payload, authConfig);
  return response.data;
};

// B. Get Work Request by ID
export const getWorkRequestById = async (workId) => {
  const url = `${config.baseURL}/api/v1/workRequestId/${workId}`;
  const response = await axios.get(url, authConfig);
  return response.data;
};
