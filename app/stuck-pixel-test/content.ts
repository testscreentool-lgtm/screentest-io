import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    h: 'What Is a Stuck Pixel?',
    p: [
      'Each pixel is made of red, green and blue sub-pixels. A stuck pixel has one or more sub-pixels that stay lit, so you see a small coloured or white dot that does not change with the picture.',
      'It differs from a dead pixel, which stays dark.',
    ],
  },
  {
    h: 'How to Find a Stuck Pixel',
    list: [
      'Clean the screen so that dust is not mistaken for a fault.',
      'Start the test. It begins on black, where lit dots are easiest to see.',
      'Move through red, green, blue and white, scanning the screen in rows each time.',
      'Note where the dot is and which colours it shows up against.',
    ],
  },
  {
    h: 'Stuck Pixel or Dead Pixel?',
    table: {
      head: ['What you see', 'Likely cause', 'What to try'],
      rows: [
        ['Red, green or blue dot on black', 'Stuck sub-pixel', 'Pixel fixer, or check the warranty'],
        ['White dot on black', 'Bright (all sub-pixels lit) pixel', 'Check the warranty'],
        ['Dark dot on white and other bright colours', 'Dead pixel', 'Check the warranty; software is unlikely to help'],
        ['Speck that disappears when wiped', 'Dust or dirt', 'Clean the screen'],
      ],
    },
    after: [
      'A stuck pixel sometimes recovers on its own or after the colour is changed over it. There is no guarantee. Our pixel fixer steps a colour patch over the spot and does not flash.',
    ],
  },
{
  h: 'How to Fix a Stuck Pixel: What to Do After You Find One',
  list: [
    'Mark down the position and the colors it shows against.',
    'If the screen is new, check the seller’s return deadline before trying anything else.',
    'Use the screen normally for a few days and look again, since some stuck pixels recover.',
    'If you try the pixel fixer, step its colour patch over the spot for a while, then repeat this test to see whether anything changed.',
    'Do not press or rub the panel. It can cause more damage.',
  ],
}
]

export const faqs: Faq[] = [
  ["How do I fix a stuck pixel?", "There is no guaranteed fix. Rule out dust, wait a few days, and you can step a colour patch over the spot with our pixel fixer. Do not press on the panel. If the screen is new, use the return period or warranty."],
  ['How do I check for a stuck pixel?', 'Show black, red, green, blue and white in full screen and look for a dot that stays the same colour when the background changes.'],
  ['Can a stuck pixel be fixed?', 'Sometimes it recovers, with or without colour cycling software. There is no guaranteed method.'],
  ['Should I press on a stuck pixel?', 'We do not recommend it. Pressure can damage the panel and may void the warranty.'],
  ['Is a stuck pixel covered by warranty?', 'It depends on the manufacturer and model. Check the pixel policy and the seller’s return period.'],
]
