import { api } from "./client";

export type HealthStatus = {
  status: "ok";
};

export type ReadyStatus = {
  status: "ready" | "degraded";
  services: {
    database: string;
    redis: string;
  };
};

/**
 * Liveness probe - checks if the application is running
 */
export async function checkHealth() {
  return await api.get<HealthStatus>("/health");
}

/**
 * Readiness probe - checks if database and redis are up
 */
export async function checkReady() {
  return await api.get<ReadyStatus>("/api/ready");
}
