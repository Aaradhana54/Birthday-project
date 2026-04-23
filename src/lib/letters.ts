import type { Letter, Memory, OpenWhenCard } from './types';

export const letters: Letter[] = [
  { slug: 'beginning', title: 'The Beginning', type: 'beginning' },
  { slug: 'memories', title: 'Our Memories', type: 'memories' },
  { slug: 'meaning', title: 'What You Mean to Me', type: 'meaning' },
  { slug: 'open-when', title: 'Open When...', type: 'open-when' },
  { slug: 'birthday', title: 'Happy Birthday!', type: 'birthday' },
];

export const beginningContent = {
  title: 'Dear Chetna,',
  paragraphs: [
    "It feels like just yesterday we were awkwardly introducing ourselves, two strangers about to share a room. Who knew that initial handshake would be the start of a three-year journey filled with so much laughter, support, and countless late-night talks?",
    "From figuring out each other's weird habits to becoming inseparable partners-in-crime, our time as roommates has been one of the most formative and beautiful chapters of my life. You turned a simple dorm room into a home.",
  ],
};

export const memoriesContent: Memory[] = [
  { id: 'mem-1', imageUrl: 'https://picsum.photos/seed/mem1/600/400', caption: 'Our first awkward selfie!', imageHint: 'friends selfie' },
  { id: 'mem-2', imageUrl: 'https://picsum.photos/seed/mem2/400/600', caption: 'That time we tried to cook and almost burned the kitchen down.', imageHint: 'friends cooking' },
  { id: 'mem-3', imageUrl: 'https://picsum.photos/seed/mem3/600/400', caption: 'Late night study sessions fueled by coffee and desperation.', imageHint: 'friends studying' },
  { id: 'mem-4', imageUrl: 'https://picsum.photos/seed/mem4/600/400', caption: 'Spontaneous road trip!', imageHint: 'friends roadtrip' },
  { id: 'mem-5', imageUrl: 'https://picsum.photos/seed/mem5/400/600', caption: 'Celebrating the small wins.', imageHint: 'friends celebrating' },
  { id: 'mem-6', imageUrl: 'https://picsum.photos/seed/mem6/600/400', caption: 'Just being silly together.', imageHint: 'friends silly' },
];

export const meaningContent = {
  title: 'To my dearest friend,',
  paragraphs: [
    "How do I even begin to describe what you mean to me? You're more than just a friend, more than a roommate.",
    "You are my confidante, the one I turn to with both my brightest joys and my deepest worries.",
    "You're my cheerleader, always believing in me, even when I don't believe in myself.",
    "You're my safe place, a constant source of comfort and understanding in a world that can often feel chaotic.",
    "Thank you for being you. Unapologetically, wonderfully you."
  ],
};

export const openWhenContent: OpenWhenCard[] = [
  { id: 'ow-1', trigger: 'Open when you feel sad', message: "Remember that every storm passes. I'm always here for you, just a call away. We'll get through it together. ❤️" },
  { id: 'ow-2', trigger: 'Open when you miss me', message: "I'm probably missing you too! Let's plan a video call or a movie night soon. Distance has nothing on us." },
  { id: 'ow-3', trigger: 'Open when you want to smile', message: "Remember that time with the karaoke? Your performance was legendary. I'm smiling just thinking about it. You're a superstar!" },
  { id: 'ow-4', trigger: 'Open when you doubt yourself', message: "You are one of the strongest, smartest, and most capable people I know. You've got this. I have zero doubts about you." },
];

export const birthdayContent = {
  title: 'Happy 20th Birthday 💖',
  paragraphs: [
    "Welcome to your twenties! A new decade of adventures, growth, and incredible moments awaits you. I am so unbelievably proud of the person you are and so excited to see the amazing things you'll do.",
    "Thank you for being my roommate, my best friend, and my safe place for the past 3 years. My life is infinitely better with you in it.",
    "Here's to you, Chetna. May your 20th year be as bright, beautiful, and wonderful as you are.",
    "With all my love,"
  ],
  endnote: "Your friend and roommate,"
};
