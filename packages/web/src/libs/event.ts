import type { PearEventForAPI } from '../@types'

const getEventsAsync = async (): Promise<PearEventForAPI[]> => {
  const response = await fetch(`${import.meta.env.SERVER_URL}/api/events`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${import.meta.env.API_KEY}`,
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch events: ${response.statusText}`);
  }

  const results = (await response.json()) as PearEventForAPI[];
  return results.map((e) => ({
    ...e,
    date: new Date(e.date),
    links: e.links.map((l) => ({
      ...l,
      deadlineAt: l.deadlineAt ? new Date(l.deadlineAt) : null,
    })),
  }));
};

const convertGenre = (genreType: string): string => {
  if (genreType === 'all-genre') {
    return '音声合成オールキャラ';
  }
  return genreType;
};

const convertEventType = (eventType: string): { name: string; color: string } => {
  if (eventType === 'fanzine') {
    return {
      name: '同人誌即売会',
      color: '#d54c00',
    };
  } else if (eventType === 'djclub') {
    return {
      name: 'DJクラブイベント',
      color: '#603885',
    };
  } else if (eventType === 'special') {
    return {
      name: 'その他のイベント',
      color: '#2d8965',
    };
  }

  return {
    name: eventType,
    color: '#404040',
  };
};

const convertEventTypeShorten = (eventType: string): { name: string; color: string } => {
  if (eventType === 'fanzine') {
    return {
      name: '即売会',
      color: '#d54c00',
    };
  } else if (eventType === 'djclub') {
    return {
      name: 'クラブ',
      color: '#603885',
    };
  } else if (eventType === 'special') {
    return {
      name: 'その他',
      color: '#2d8965',
    };
  }

  return {
    name: eventType,
    color: '#404040',
  };
};

const convertPostalCode = (rawPostalCode: string): string => {
  const code = rawPostalCode.match(/^([0-9]{3})([0-9]{4})$/);
  if (!code) return '';
  return `${code[1]}-${code[2]}`;
};

const getPrefecture = (rawAddress: string, withSuffix: boolean = false): string => {
  const pref = rawAddress.match(/^(.{2,3})[都道府県]/);
  if (!pref) return '';
  const prefName = pref[1];
  if (prefName === '北海') return '北海道';
  if (withSuffix) {
    if (prefName === '東京') return '東京都';
    if (prefName === '京都') return '京都府';
    if (prefName === '大阪') return '大阪府';
    return `${prefName}県`;
  }
  return prefName;
};

export default {
  getEventsAsync,
  convertGenre,
  convertPostalCode,
  convertEventType,
  convertEventTypeShorten,
  getPrefecture,
};
