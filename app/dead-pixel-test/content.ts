import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What Is a Dead Pixel?",
    "p": ["A dead pixel is a pixel that does not light up, so it shows as a small black dot on every bright colour. It differs from a stuck pixel, which stays lit in one colour, and from dust, which sits on the surface and wipes away.","It is usually a manufacturing or wear fault in the panel, and it generally cannot be repaired."]
  },
  {
    "h": "How Do I Know If I Have a Dead Pixel?",
    "p": [
      "A dead pixel appears as a tiny dark dot that stays in exactly the same place on every bright colour. Cycle through the solid colours in full screen and look for dots that never change."
    ],
    "table": {
      "head": [
        "What you see",
        "Likely cause",
        "Easiest to see on",
        "Can software help?"
      ],
      "rows": [
        [
          "Dark dot on every colour",
          "Dead pixel",
          "White",
          "No"
        ],
        [
          "Red, green or blue dot",
          "Stuck sub-pixel",
          "Black",
          "Sometimes"
        ],
        [
          "White dot",
          "Hot pixel",
          "Black",
          "Rarely"
        ],
        [
          "Speck that moves or disappears when wiped",
          "Dust or dirt",
          "White",
          "Not needed, clean it"
        ]
      ]
    }
  },
  {
    "h": "How to Run the Test",
    "list": [
      "Clean the screen with a soft microfibre cloth.",
      "Start the test and use a click or the arrow keys to change colour.",
      "On each colour, scan from left to right in rows.",
      "Note where any dot is, then check it again on the other colours.",
      "Photograph a defect with another device. A screenshot will not show it, because the fault is in the panel."
    ]
  },
  {
    "h": "Dead Pixel Test on a Phone, iPhone, Android or Laptop",
    "p": ["The test runs in the browser, so a phone, tablet or laptop is checked the same way: clean the screen, turn off automatic brightness, open the test and step through the colours. Some mobile browsers keep part of their address bar visible instead of going fully full screen, so look at the whole panel and note any edge the page does not cover."]
  },
  {
    "h": "How Many Dead Pixels Are Acceptable?",
    "sources": [["ISO catalogue (search “ISO 9241-307”)","https://www.iso.org/"]],
    "p": [
      "There is no single rule. Each manufacturer and seller sets its own policy, which can differ by model and by where the pixel is.",
      "Some manufacturers refer to the pixel fault classes in ISO 9241-307, which replaced the older ISO 13406-2. Read the warranty for your exact model. During a seller’s return period you may be able to return a screen for reasons the manufacturer warranty would not cover."
    ]
  },
  {
    "h": "Can You Fix a Dead Pixel?",
    "p": [
      "Generally not. A pixel that stays dark usually needs a panel repair or replacement.",
      "A pixel stuck on a colour is different: it sometimes recovers on its own or after the colour is changed over it. There is no dependable success rate, and it may return. Our pixel fixer steps a colour patch over the spot and does not flash."
    ]
  },
  {
    "h": "When Should I Test for Dead Pixels?",
    "list": [
      "As soon as a new screen arrives, while you can still return it.",
      "Before paying for a used phone, laptop or monitor.",
      "Before a warranty ends.",
      "After a knock, drop or transport."
    ],
    "after": [
      "This test relies on your eyes. It does not detect pixel faults automatically or certify a screen against any standard."
    ]
  },
{
  h: 'What to Include in a Warranty or Return Claim',
  p: ['Check the seller’s return deadline first, because it is usually the shorter one. Then gather:'],
  list: [
    'The model name, serial number and proof of purchase.',
    'A photo of the defect taken with another device, plus one that shows where on the screen it is.',
    'The colors on which the dot appears, and whether it is dark or lit.',
    'The date you first noticed it, and whether the screen has been dropped or damaged.',
  ],
}
]

export const faqs: Faq[] = [
  ["What is a dead pixel?", "A pixel that never lights up, so it appears as a small black dot on every bright colour. It differs from a stuck pixel, which stays lit, and from dust, which wipes off."],
  [
    "How do I know if I have a dead pixel?",
    "Show solid colours in full screen. A dead pixel stays dark in the same spot on all of them. Clean the screen first so dust is not mistaken for one."
  ],
  [
    "How many dead pixels are acceptable?",
    "It depends on the manufacturer, seller and model. Check the pixel policy in your warranty and the seller’s return terms."
  ],
  [
    "Can you fix a dead pixel?",
    "A truly dead pixel usually cannot be fixed with software. A stuck, coloured pixel sometimes recovers."
  ],
  [
    "When should I test for dead pixels?",
    "When a screen is new, before buying used, before the warranty ends and after any physical damage."
  ],
  [
    "What’s the difference between dead and stuck pixels?",
    "A dead pixel stays dark. A stuck pixel stays lit in one colour. A stuck pixel with all its sub-pixels lit looks white (sometimes called a hot or bright pixel)."
  ],
  [
    "Will my warranty cover dead pixels?",
    "Only if the fault meets the terms of that warranty, which vary. Keep photos and your proof of purchase and ask the manufacturer."
  ]
]
