import { api } from "../client";

export interface VastuAnalyzeRequest {
  propertyType: string;
  address: string;
  floorPlan: string;
  facing: string;
  rooms: Record<string, any>;
  measurements: Record<string, any>;
}

export async function analyzeProperty(data: VastuAnalyzeRequest) {
  return await api.post<any>("/api/vastu/analyze", data);
}

export async function getDirectionAnalysis(lat: number, lng: number, facing: string) {
  return await api.get<any>("/api/vastu/direction", {
    params: { lat, lng, facing }
  });
}
