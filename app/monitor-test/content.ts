import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "How Do I Test My Monitor for Problems?",
    "p": [
      "Set the monitor to its native resolution, run the full test suite, and look at each screen carefully. The suite steps through eight full-screen patterns that you judge by eye."
    ],
    "table": {
      "head": [
        "Screen",
        "What to look for"
      ],
      "rows": [
        [
          "Black",
          "Lit pixels and backlight bleed"
        ],
        [
          "White",
          "Dark pixels, tint and uneven brightness"
        ],
        [
          "Red, green and blue",
          "Pixels that stay dark or show another colour"
        ],
        [
          "Gradient",
          "Visible banding"
        ],
        [
          "Text sharpness",
          "Blurred edges or colour fringes"
        ],
        [
          "Grid",
          "Bent, uneven or shimmering lines"
        ]
      ]
    },
    "after": [
      "Refresh rate and motion blur are not part of these eight screens. Check them with the refresh rate test and response time test."
    ]
  },
  {
    "h": "Checklist for a New Monitor",
    "list": [
      "Inspect the panel, stand and ports for physical damage.",
      "Set native resolution and the highest supported refresh rate in your operating system.",
      "Run the eight screens in a dim room.",
      "Run the refresh rate test and the response time test.",
      "Photograph anything unusual and check the seller’s return period."
    ]
  },
  {
    "h": "Gaming and 4K Monitor Test Notes",
    "p": ["For a gaming monitor test, run the refresh rate test and the response time test after the basic patterns. For a 4K monitor test, set the display to its native 3840 × 2160 resolution first, then run each pattern.","This page does not play a full moving-object motion test. The response time test shows a moving pattern so you can look for ghosting by eye."]
  },
  {
    "h": "Limits of an Online Monitor Test",
    "p": [
      "These patterns help you find visible faults. They do not measure brightness, contrast, colour accuracy or response time in milliseconds, and they cannot detect faults in cables or hardware by themselves."
    ]
  }
]

export const faqs: Faq[] = [
  [
    "How do I test my monitor for problems?",
    "Show solid colours, a gradient, text and a grid in full screen at native resolution, then check refresh rate and motion separately."
  ],
  [
    "What is a good monitor response time for gaming?",
    "Lower is better for fast games, but advertised figures are measured in different ways. Compare independent reviews and judge motion on your own screen."
  ],
  [
    "Should I calibrate my monitor?",
    "Yes if colour matters to your work, using a hardware colorimeter. Otherwise a standard or sRGB picture mode is a reasonable start."
  ],
  [
    "How often should I test my monitor?",
    "When it is new, after it has been moved or knocked, before the warranty ends and whenever something looks wrong."
  ],
  [
    "What refresh rate do I need for gaming?",
    "60Hz is usable, 120Hz to 165Hz is noticeably smoother, and 240Hz or more mainly benefits competitive play. Your computer or console must be able to output it."
  ],
  [
    "How do I fix monitor color problems?",
    "Reset the picture mode, check colour temperature, turn off night light, check the graphics driver output range and try another cable. Calibrate with hardware if it matters."
  ]
]
