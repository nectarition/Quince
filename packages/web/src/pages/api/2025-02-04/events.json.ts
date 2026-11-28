import event from '../../../libs/event';
import { getResponseJSON } from '../../../libs/response';

export const GET = async () => {
  const events = await event.getEventsAsync();
  const filteredEvents = events.filter((e) => e.date);
  return getResponseJSON(
    filteredEvents.map((e) => ({
      id: e.externalId,
      name: e.eventName,
      date: e.date.getTime(),
      type: e.eventType,
      websiteURL: e.websiteURL,
      venueName: e.venue.name,
      roomName: e.roomName,
    })),
  );
};
