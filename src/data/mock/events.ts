export interface Event {
  id: string;
  title: string;
  type: "webinar" | "live_session" | "counseling";
  date: string;
  status: "UPCOMING" | "LIVE" | "COMPLETED";
}

export const mockEvents: Event[] = [
  { id: "1", title: "Vedic basics webinar", type: "webinar", date: "2025-03-01T18:00:00Z", status: "UPCOMING" },
  { id: "2", title: "Tarot Q&A live", type: "live_session", date: "2025-02-28T20:00:00Z", status: "UPCOMING" },
];
