import { api } from "../client";

export interface KundliGenerateRequest {
  name: string;
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  latitude?: number;
  longitude?: number;
  timezone?: string;
  ayanamsa?: string;
  language?: string;
}

export async function generateKundli(data: KundliGenerateRequest) {
  return await api.post<any>("/api/astrology/kundli/generate", data);
}

export interface PersonForMatch {
  name: string;
  dob: string;
  tob: string;
  pob: string;
}

export async function matchKundli(person1: PersonForMatch, person2: PersonForMatch) {
  return await api.post<any>("/api/astrology/match", { person1, person2 });
}

export async function getPanchang(date: string, location: string) {
  return await api.get<any>("/api/astrology/panchang", {
    params: { date, location }
  });
}

export async function getMuhurat(date: string, purpose: string, location: string) {
  return await api.get<any>("/api/astrology/muhurat", {
    params: { date, purpose, location }
  });
}
