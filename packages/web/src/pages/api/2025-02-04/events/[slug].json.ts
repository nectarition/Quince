import { getResponseJSON } from '../../../../libs/response';
import event from '../../../../libs/event';
import type { APIRoute } from 'astro';
import type { PearEventForAPI } from '../../../../@types';

export const GET: APIRoute = async ({ props }) => {
  const e = props.data as PearEventForAPI;
  const filteredEvent = {
    id: e.externalId,
    name: e.eventName,
    date: e.date.getTime(),
    type: e.eventType,
    websiteURL: e.websiteURL,
    venueName: e.venue.name,
    roomName: e.roomName,
  };
  return getResponseJSON(filteredEvent);
};

export const getStaticPaths = async () => {
  const events = await event.getEventsAsync();
  return events.map((e) => ({ params: { slug: e.externalId }, props: { data: e } }));
};
