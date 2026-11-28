import ics, { type ICalEventData } from 'ical-generator';
import eventLib from '../libs/event';
import dateLib from '../libs/date';

export const GET = async () => {
  const fetchedEvents = await eventLib.getEventsAsync();

  const events = fetchedEvents.map((e) => ({ externalId: e.externalId, links: e.links }))
    .map(({ externalId, links }) => {
      const event = fetchedEvents.find((e) => e.externalId === externalId);
      if (!event) {
        throw new Error('event not found');
      }

      const eventDate = dateLib.format(event.date.getTime(), 'YYYY/M/D');
      const baseDescriptions = ['-----', '', `https://vo.nrsy.jp`];

      return links
        .filter((link) => link.deadlineAt)
        .sort((a, b) => (a.deadlineAt?.getTime() ?? Number.MIN_SAFE_INTEGER) - (b.deadlineAt?.getTime() ?? Number.MAX_SAFE_INTEGER))
        .reduce((p, c) => {
          if (!c.deadlineAt) return p;
          const limitDate = new Date(c.deadlineAt);
          const descriptions = [`${event.eventName} (${eventDate} 開催)`, `リンク: ${c.url}`, ...baseDescriptions];

          return [
            ...p,
            {
              summary: `〆 ${event.eventName} ${c.name}`,
              description: descriptions.join('\n'),
              url: c.url,
              start: new Date(limitDate.getUTCFullYear(), limitDate.getUTCMonth(), limitDate.getUTCDate()),
              end: new Date(limitDate.getUTCFullYear(), limitDate.getUTCMonth(), limitDate.getUTCDate()),
              allDay: true,
            },
          ];
        }, [] as ICalEventData[]);
    })
    .flat();

  const cal = ics({
    name: `音声合成系イベント 締め切りカレンダー`,
    timezone: 'Asia/Tokyo',
    events,
  });

  return new Response(cal.toString(), {
    headers: {
      // 'Content-Type': 'text/plain',
      'Content-Type': 'text/calendar',
    },
  });
};
