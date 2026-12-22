import { Config } from "@netlify/functions";
import { auth } from "../../db/auth.js";

export default async (req: Request) => {
  return auth.handler(req);
};

export const config: Config = {
  path: "/api/auth/*",
};
