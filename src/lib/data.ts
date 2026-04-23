import type { Episode, Season } from './types';

export const continueWatching: Episode[] = [
  {
    id: 'cw1',
    title: 'Midnight Talks',
    description: 'Another late night conversation that went on until sunrise.',
    duration: '2 hr 15 min',
    imageId: 'midnight-talks',
  },
  {
    id: 'cw2',
    title: 'Laughing Without Reason',
    description: 'That time we couldn\'t stop laughing at nothing.',
    duration: '30 min',
    imageId: 'laughing-reason',
  },
];

export const topPicks: Episode[] = [
  {
    id: 'tp1',
    title: 'The First Day We Met',
    description: 'The awkward but fateful beginning of it all.',
    duration: '5 min',
    imageId: 'first-day',
  },
  {
    id: 'tp2',
    title: 'Hard Times Together',
    description: 'How we supported each other through thick and thin.',
    duration: '45 min',
    imageId: 'hard-times',
  },
  {
    id: 'tp3',
    title: 'Cooking Experiments',
    description: 'Our chaotic and hilarious attempts at being chefs.',
    duration: '1 hr 5 min',
    imageId: 'roommate-life-2',
  },
];

export const popularSeasons: Season[] = [
  {
    id: 's1',
    seasonNumber: 1,
    title: 'First Meeting',
    episodes: [
      {
        id: 's1e1',
        title: 'The Awkward Handshake',
        description: 'Relive the moment it all began.',
        duration: '2 min',
        imageId: 'first-day',
      },
    ],
  },
  {
    id: 's2',
    seasonNumber: 2,
    title: 'Roommate Life',
    episodes: [
      {
        id: 's2e1',
        title: 'Who Ate My Snacks?',
        description: 'The great snack mystery of 2022.',
        duration: '15 min',
        imageId: 'roommate-life-1',
      },
      {
        id: 's2e2',
        title: 'Kitchen Disasters',
        description: 'When we almost set the kitchen on fire.',
        duration: '22 min',
        imageId: 'roommate-life-2',
      },
    ],
  },
  {
    id: 's3',
    seasonNumber: 3,
    title: 'Crazy Memories',
    episodes: [
      {
        id: 's3e1',
        title: 'The Karaoke Night',
        description: 'Our legendary, tone-deaf performance.',
        duration: '28 min',
        imageId: 'crazy-memories-2',
      },
      {
        id: 's3e2',
        title: 'Party Animals',
        description: 'Dancing like nobody was watching.',
        duration: '48 min',
        imageId: 'crazy-memories-1',
      },
    ],
  },
  {
    id: 's4',
    seasonNumber: 4,
    title: 'Future Dreams',
    episodes: [
      {
        id: 's4e1',
        title: 'World Domination Plan',
        description: 'Our ambitious plans for the future.',
        duration: '35 min',
        imageId: 'future-dreams-2',
      },
      {
        id: 's4e2',
        title: 'Watching the Sunset',
        description: 'Dreaming big as the sun goes down.',
        duration: '10 min',
        imageId: 'future-dreams-1',
      },
    ],
  },
];
