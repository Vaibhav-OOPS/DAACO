import dotenv from "dotenv";
dotenv.config();

export const config = {
  baseURL: process.env.BASE_URL,
  username: process.env.BASIC_AUTH_USER,
  password: process.env.BASIC_AUTH_PASSWORD,
};