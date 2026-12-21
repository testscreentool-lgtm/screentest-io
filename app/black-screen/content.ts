import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "Why Should You Run a Black Screen Test?",
    "p": [
      "A black screen test makes anything that still emits light stand out: stuck pixels, backlight bleed, IPS glow and clouding. These are easy to miss on a busy desktop or a bright web page.",
      "Run it on a new monitor, laptop, phone or TV while you can still return it, and before buying a used device. Check the seller or manufacturer for the return period and pixel policy that apply to you."
    ]
  },
  {
    "h": "How Long Should You Run a Black Screen Test?",
    "p": [
      "A minute or two is normally enough to scan the whole panel. There is no fixed duration: finish when you have checked every area carefully."
    ],
    "list": [
      "Clean the screen first so dust is not mistaken for a defect.",
      "Dim the room and wait a short while for your eyes to adjust.",
      "View the screen head on from your normal distance.",
      "Scan the corners and edges, then work through the centre in rows."
    ]
  },
  {
    "h": "What Should You Look For During Black Screen Testing?",
    "p": [
      "Look for small lit dots, light leaking from the edges and patches that are brighter than the rest of the panel."
    ],
    "table": {
      "head": [
        "What you see",
        "Likely cause",
        "What to do"
      ],
      "rows": [
        [
          "A small white or coloured dot that never moves",
          "Stuck or hot pixel",
          "Confirm on other colours, then try the pixel fixer or check the warranty"
        ],
        [
          "Light from edges or corners that stays put as you move",
          "Backlight bleed",
          "Judge it at normal brightness and contact the seller if it distracts you"
        ],
        [
          "A glow that shifts as you change viewing angle",
          "IPS glow",
          "Normal panel behaviour to some degree"
        ],
        [
          "Blotchy lighter areas",
          "Clouding or uneven backlight",
          "Compare on a gray screen before deciding"
        ]
      ]
    },
    "after": [
      "A dead pixel stays dark, so it is invisible on black. Use the white screen or dead pixel test to find one."
    ]
  },
  {
    "h": "What a Browser Test Can and Cannot Tell You",
    "p": [
      "This page shows solid black and you judge the result by eye. It does not measure black level, contrast ratio or light leakage. That needs a light meter or colorimeter. A photo of the screen often exaggerates glow, so compare what you see in person.",
      "LCD panels keep a backlight on behind black pixels, so some glow in a dark room is expected. OLED pixels switch off for black, so an OLED panel should look uniformly dark."
    ]
  }
]

export const faqs: Faq[] = [
  [
    "How long should I run a black screen test to detect dead pixels?",
    "Long enough to scan every part of the screen, usually a minute or two. Note that black reveals lit (stuck or hot) pixels. Dead pixels stay dark, so look for them on a white screen."
  ],
  [
    "Why do I see bright spots on a black screen?",
    "A sharp dot that never moves is usually a stuck or hot pixel. A soft glow near the edges is usually backlight bleed or IPS glow. Dust on the surface moves or disappears when you wipe it."
  ],
  [
    "When should I test my new monitor or phone screen?",
    "As soon as you receive it, so that any problem is found within the seller’s return period. Return periods and pixel policies differ, so check yours."
  ],
  [
    "Can a black screen test damage my display?",
    "Showing a solid black image is ordinary use of a display and is not expected to cause damage."
  ],
  [
    "What is the difference between dead pixels and stuck pixels?",
    "A dead pixel stays dark whatever is on screen. A stuck pixel stays lit in one colour, or white. A stuck pixel may sometimes recover; a dead pixel usually needs a panel repair or replacement."
  ]
]
