import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What Is Monitor Response Time and Why Does It Matter?",
    "p": [
      "Response time is how long a pixel takes to change from one shade to another. When it is slow compared with the refresh rate, moving objects leave a trail.",
      "Manufacturers usually quote gray-to-gray (GTG) figures in milliseconds, measured under conditions of their choosing. This page cannot measure milliseconds. It moves shapes across the screen at a steady speed so you can see trails and compare settings."
    ]
  },
  {
    "h": "How to Check for Ghosting and Motion Blur",
    "list": [
      "Set the monitor to its highest refresh rate first.",
      "Start the test and follow the moving shape with your eyes.",
      "Look for a dark or faint trail behind it (ghosting) or a bright halo (overshoot, also called inverse ghosting).",
      "Change the overdrive setting in the monitor menu (it may be called Response Time, Trace Free or AMA) and compare.",
      "Keep the level with the shortest trail and no obvious halo."
    ],
    "after": [
      "Some blur remains on any sample-and-hold screen, including fast ones, because each frame stays visible until the next. A phone camera or screenshot will not show ghosting faithfully."
    ]
  },
  {
    "h": "GTG and MPRT",
    "table": {
      "head": [
        "Term",
        "What it describes"
      ],
      "rows": [
        [
          "GTG (gray-to-gray)",
          "How quickly the pixel changes shade"
        ],
        [
          "MPRT (moving picture response time)",
          "How long motion appears blurred to the eye, affected by how long each frame is displayed"
        ],
        [
          "Overdrive",
          "Extra drive to speed up pixel changes; too much causes halos"
        ]
      ]
    }
  },
  {
    "h": "Monitor ms Test: What the Milliseconds Mean",
    "p": [
      "Search for a monitor ms test and you are usually looking for pixel response time. A browser cannot time a pixel in milliseconds; that needs a light sensor and laboratory method. What you can see here is the result: trails, halos and blur.",
      "It helps to compare response time with frame time. At 60Hz a frame lasts 16.7 ms, at 144Hz 6.9 ms and at 240Hz 4.2 ms. A pixel change that takes longer than a frame tends to leave a visible trail."
    ]
  },
  {
    "h": "Response Time by Panel Type",
    "table": {
      "head": [
        "Panel",
        "General tendency"
      ],
      "rows": [
        [
          "OLED",
          "Very fast pixel changes"
        ],
        [
          "TN",
          "Fast, with weaker colour and viewing angles"
        ],
        [
          "IPS",
          "Fast to moderate, varies widely by model"
        ],
        [
          "VA",
          "Often slower in dark shades, which can look like black smearing"
        ]
      ]
    },
    "after": [
      "These are tendencies only. Check measured reviews of the exact model."
    ]
  }
]

export const faqs: Faq[] = [
  ["Is this a monitor latency test?", "No. It shows a moving pattern so you can judge ghosting by eye. Input latency and response time in milliseconds need dedicated measuring equipment."],
  [
    "What is monitor response time and why does it matter?",
    "It is the time a pixel takes to change. Slow changes cause trails behind moving objects, which matters most in fast games."
  ],
  [
    "How do I test my monitor’s response time?",
    "You can check its visible effect by following a moving object and looking for trails or halos. A figure in milliseconds needs laboratory equipment."
  ],
  [
    "What is a good response time for gaming?",
    "Lower is better for fast games. Advertised figures are not directly comparable between brands, so look at independent reviews."
  ],
  [
    "What is monitor ghosting and how do I fix it?",
    "Ghosting is a trail behind moving objects. Try the monitor’s overdrive setting and the highest refresh rate your system supports."
  ],
  [
    "What is overdrive and how do I adjust it?",
    "Overdrive speeds up pixel transitions. Change it in the monitor menu while watching the test, and step back if bright halos appear."
  ],
  [
    "What’s the difference between GTG and MPRT response time?",
    "GTG describes the pixel transition. MPRT describes perceived motion blur, which also depends on how long each frame is shown."
  ]
]
