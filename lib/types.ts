export enum EventType {
  SPEAKER = "SPEAKER",
  WORKSHOP = "WORKSHOP",
  QNA = "QNA",
  MINIEVENT = "MINIEVENT",
  MEAL = "MEAL",
  OTHER = "OTHER",
}

export interface Location {
  description: string;
  latitude: number;
  longitude: number;
}

export interface Event {
  _id: string;
  eventId: string;
  isStaff: boolean;
  name: string;
  description: string;
  startTime: number;
  endTime: number;
  eventType: string;
  exp: number;
  locations: Location[];
  isAsync: boolean;
  mapImageUrl: string;
  sponsor: string;
  points: number;
  isPrivate: boolean;
  displayOnStaffCheckIn: boolean;
  isPro: boolean;
}
