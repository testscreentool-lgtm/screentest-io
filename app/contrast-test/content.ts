import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What Is a Good Contrast Ratio for a Monitor?",
    "p": [
      "It depends on the panel type and what you do. Higher native contrast gives deeper blacks and matters most for films and games in a dim room.",
      "Contrast ratio is the luminance of white divided by the luminance of black. This page shows patterns for judging it by eye; it cannot measure the ratio of your screen."
    ],
    "table": {
      "head": [
        "Panel type",
        "Typical native contrast in published specifications",
        "Suits"
      ],
      "rows": [
        [
          "IPS",
          "Around 1000:1, higher on some newer panels",
          "Office work, colour work, wide viewing angles"
        ],
        [
          "VA",
          "Around 3000:1 or more",
          "Films and dark scenes"
        ],
        [
          "TN",
          "Around 1000:1",
          "Fast, low-cost gaming screens"
        ],
        [
          "OLED",
          "Very high, because black pixels switch off",
          "Dark-room viewing and HDR"
        ]
      ]
    }
  },
  {
    "h": "How to Read Each Test Pattern",
    "list": [
      "Black and white blocks: black should look dark and white clean, without bleeding into each other.",
      "Gray scale ramp: neighbouring steps should be distinguishable at both the dark and light ends.",
      "Checkerboard: look for haloes, smearing or blocks that change brightness.",
      "Smooth gradient: visible bands suggest banding from settings, the panel or the signal depth.",
      "Gamma: viewed from a distance, the solid block should be close to the striped area. Browser zoom and display scaling distort this, so set zoom to 100 percent and treat it as a rough guide."
    ]
  },
  {
    "h": "Native Contrast and Dynamic Contrast",
    "p": [
      "Native (static) contrast compares white and black shown with the same backlight setting. Dynamic contrast figures compare them at different backlight levels, so they are not something you see in one picture. Compare native figures when shopping."
    ]
  }
]

export const faqs: Faq[] = [
  [
    "What is a good contrast ratio for a monitor?",
    "For IPS and TN panels about 1000:1 is typical, VA panels are commonly 3000:1 or more, and OLED is far higher. Higher matters most for dark content."
  ],
  [
    "What is the difference between native contrast and dynamic contrast?",
    "Native contrast is what the panel can show in a single image. Dynamic contrast changes the backlight between images to produce a much larger number."
  ],
  [
    "What is gamma 2.2 vs 2.4 for monitors?",
    "Gamma 2.2 is the usual target for computer and web use. 2.4 is commonly used for video viewed in a dark room and makes shadows look deeper."
  ],
  [
    "Why does OLED have infinite contrast?",
    "An OLED pixel showing black emits no light, so dividing white by black gives an extremely high or undefined ratio. Reflections in a bright room still lower what you perceive."
  ]
]
