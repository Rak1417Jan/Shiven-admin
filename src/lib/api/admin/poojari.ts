import { api } from "../client";

export async function listPoojas() {
  return await api.get<any>("/api/poojari/poojas");
}
