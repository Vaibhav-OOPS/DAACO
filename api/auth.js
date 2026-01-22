import { config } from "../config/config.js";

export const authConfig = {
  auth: {
    username: config.username,
    password: config.password,
  },
  headers: {
    "Content-Type": "application/json",
  },
};