export type LoggedInUser = {
  name: string;
};

export type LoginResult = {
  apiToken: string;
  user: LoggedInUser;
};

export type AuthorizeURLResult = {
  url: string;
};

export interface PearSubmissionEvent {
  id: number;
  eventName: string;
  venueName: string;
  date: Date;
  websiteURL: string;
  notes: string;
  email: string;
  createdAt: Date;
}

export interface PearVenue {
  id: number;
  name: string;
  postalCode: string;
  address: string;
}

export type PearEvent = {
  id: number;
  externalId: string;
  venueId: number;
  eventName: string;
  date: Date;
  eventType: EventType;
  genreName: string;
  websiteURL: string;
  remarks: string;
  roomName: string;
  order: number;
  organizerName: string;
  isPublic: boolean;
  isPickUp: boolean;
  pickUpMessage: string | null;
  bannerURL: string | null;
  links: PearEventLink[];
  subEvents: PearSubEvent[];
};

export type PearEventForAPI = Omit<PearEvent, 'eventType'> & {
  venue: PearVenue;
  eventType: EventTypeLower;
};

export type EventType = 'Fanzine' | 'DjClub' | 'Special';
export type EventTypeLower = 'fanzine' | 'djclub' | 'special';

export interface PearEventLink {
  id: number;
  order: number;
  name: string;
  url: string;
  deadlineAt: Date | null;
}

export type PearSubEvent = {
  id: number;
  order: number;
  eventName: string;
  genreName: string;
  url: string;
};

export interface PearChangeRequest {
  id: number;
  eventId: number;
  remarks: string;
  email: string;
  createdAt: Date;
}

export interface ChangeRequestPayload {
  externalId: string;
  remarks: string;
  email: string;
}

export interface PearMail {
  to: string;
  bcc?: string;
  message: {
    subject: string;
    text: string;
  };
}
