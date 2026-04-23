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
  { id: 'mem-1', type: 'image', url: '/images/mem10.jpeg', caption: 'Our first awkward selfie!', imageHint: 'friends selfie' },
  { id: 'mem-2', type: 'image', url: '/images/mem11.jpeg', caption: 'Kitchen chaos chronicles.', imageHint: 'friends happy' },
  { id: 'mem-3', type: 'image', url: '/images/mem3.jpeg', caption: 'Enjoying together', imageHint: 'friends enjoying' },
  { id: 'video-1', type: 'video', url: '/videos/mem-video-1.mp4', caption: 'A special video moment.' },
  { id: 'mem-4', type: 'image', url: '/images/mem4.jpeg', caption: 'Ghumne gaye the sath me', imageHint: 'friends exploring' },
  { id: 'mem-5', type: 'image', url: '/images/mem5.jpeg', caption: 'Exploring the city together.', imageHint: 'friends city' },
  { id: 'mem-6', type: 'image', url: '/images/mem6.jpeg', caption: 'Just being silly.', imageHint: 'friends silly' },
  { id: 'video-2', type: 'video', url: '/videos/mem-video-2.mp4', caption: 'Another beautiful memory.' },
  { id: 'mem-7', type: 'image', url: '/images/mem7.jpeg', caption: 'Adventures await.', imageHint: 'friends adventure' },
  { id: 'mem-8', type: 'image', url: '/images/mem8.jpeg', caption: 'Good times.', imageHint: 'friends smiling' },
  { id: 'mem-9', type: 'image', url: '/images/mem9.jpeg', caption: 'Unforgettable moments.', imageHint: 'friends fun' },
  { id: 'mem-10', type: 'image', url: '/images/mem1.jpeg', caption: 'Forever friends.', imageHint: 'friends together' },
  { id: 'mem-11', type: 'image', url: '/images/mem12.jpeg', caption: 'Partners in crime.', imageHint: 'friends together' },
  { id: 'mem-12', type: 'image', url: '/images/mem10.jpeg', caption: 'Another great day!', imageHint: 'friends happy' }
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
