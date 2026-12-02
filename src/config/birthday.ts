export const birthday = {
  name: 'Meghaa',
  dob: '7 December 2001',
  date: '7 December 2026',
  age: 25,
  tagline: '25 years. Countless memories. Miles to go.',
  magazine: [
    { title: 'The Beginning', subtitle: '7 December 2001', body: 'A story began on a December morning. Since then, every year has added another reason to celebrate the person you have become.' },
    { title: 'The Person Behind the Smile', subtitle: 'A light all your own', body: 'Warmth, wit, and a way of making every room feel a little more like home. That is your quiet superpower.' },
    { title: 'Moments Worth Remembering', subtitle: 'Collected along the way', body: 'The long talks, unplanned detours, and ordinary days that somehow became the ones we keep.' },
    { title: '25 Years of Being Extraordinary', subtitle: 'One of one', body: 'A quarter century of becoming more yourself. The best parts of your story are still ahead.' },
    { title: 'The Little Things That Make You Special', subtitle: 'The details matter', body: 'Your generous heart. Your laugh. The way you show up. The small things are the biggest things.' },
    { title: 'Here’s to the Next Chapter', subtitle: 'More miles to go', body: 'May the next year bring brave beginnings, soft landings, open roads, and all the joy you deserve.' },
  ],
  wishes: [
    {
      label: 'A NOTE FROM YOUR BROTHER',
      title: 'My Brother, My Constant',
      photo: { src: '/assets/images/wishes/brother.png', alt: 'Three people smiling together indoors', width: 1600, height: 739 },
      message: ['Happy birthday to Megha, who’s been by my side through everything. Thanks for always having my back and making life so much brighter. I’m so lucky to call you my brother!'],
      signature: 'Your Brother',
    },
    {
      label: 'A NOTE FROM YOUR FAMILY',
      title: 'Our Pride, Our Happiness',
      photo: { src: '/assets/images/wishes/family.png', alt: 'Four family members together beneath a floral backdrop', width: 1600, height: 1200 },
      message: [
        'Happy, happy, happiest birthday, Megha! ❤️',
        'You deserve the best, for achieving everything you once dreamed of despite all the obstacles.',
        'You overcame every challenge on your own and made us incredibly proud.',
        'God bless you with endless happiness and success, Nanna! 🥹🫂',
      ],
      signature: 'With love, Your Family',
    },
  ],
  memories: [
    ['01', 'The first little adventure', 'Every great story starts somewhere.'],
    ['02', 'A day in the sun', 'The kind of afternoon you wish could last.'],
    ['03', 'The long way home', 'Because the best moments never need a shortcut.'],
    ['04', 'All together', 'The people who make every place feel right.'],
    ['05', 'A little celebration', 'For no reason other than being here.'],
    ['06', 'The candid one', 'The laugh that arrived before the camera.'],
    ['07', 'Somewhere new', 'Another pin on the map, another story.'],
    ['08', 'The golden hour', 'A moment that felt like yours.'],
  ],
  letter: `Dear Meghaa,\n\nTwenty-five looks like possibility. May you keep choosing the roads that make you feel most alive, finding beauty in the small moments, and knowing how deeply you are loved.\n\nHere is to the chapters you have written, and the wonderful ones still waiting.\n\nHappy birthday.\n\nAlways,\nSomeone who believes in you`,
  final: 'May every road you take lead to happiness, every dream find its way to reality, and every new chapter be more beautiful than the last.',
} as const;

export type Birthday = typeof birthday;
