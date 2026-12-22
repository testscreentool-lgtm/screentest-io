import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What This Brightness Test Does",
    "p": [
      "The test fills the screen with shades from black to full white so you can judge your brightness setting and how evenly the screen lights up. It does not change your monitor’s backlight and it cannot measure nits.",
      "Use your monitor’s on-screen menu or your device’s brightness slider to change the actual output while the pattern is showing."
    ]
  },
  {
    "h": "How to Set Monitor Brightness by Eye",
    "list": [
      "Turn off automatic or adaptive brightness while you adjust.",
      "Show the full white level in your usual room lighting.",
      "Lower brightness until the white looks comfortable, not like a lamp. Comparing it with a sheet of white paper beside the screen is a rough guide.",
      "Show the middle levels and check that the screen looks even from corner to corner.",
      "Adjust again for day and night if your lighting changes a lot."
    ]
  },
  {
    "h": "What Nit Ratings Mean",
    "p": [
      "A nit is one candela per square metre (cd/m²), a unit of how much light a screen gives off. A higher peak helps in bright rooms and with HDR highlights. A nit figure on a box is usually a maximum, not the level you will use day to day.",
      "Comfortable brightness depends on your room, the screen size, how far you sit and your own eyes. Measuring what your screen actually emits needs a colorimeter or light meter."
    ]
  },
  {
    "h": "Understanding DisplayHDR Certifications",
    "sources": [["VESA DisplayHDR (displayhdr.org)","https://displayhdr.org/"]],
    "p": [
      "DisplayHDR is a certification programme from VESA. The number in the tier name, such as 400, 600 or 1000, refers to the peak luminance in nits that the tier is built around. Higher tiers also set stricter requirements for the backlight or panel.",
      "A certification does not guarantee how good HDR will look to you. Local dimming, contrast and the content itself matter too. This page cannot verify HDR performance or certification."
    ]
  },
  {
    "h": "Nits Test: What You Can Check Online",
    "p": [
      "A website cannot read how many nits your screen emits. A nits test in a browser shows you known shades so you can judge brightness and uniformity by eye. For a number, use a colorimeter or light meter with its software, or look up measured results for your model from an independent reviewer."
    ]
  },
  {
    "h": "Starting Points for Different Rooms",
    "p": [
      "These are common starting points, not standards. Adjust until white looks comfortable to you."
    ],
    "table": {
      "head": [
        "Room",
        "Often used starting level"
      ],
      "rows": [
        [
          "Dark room, evening",
          "About 80 to 120 nits"
        ],
        [
          "Typical office lighting",
          "About 120 to 200 nits"
        ],
        [
          "Bright room with daylight",
          "About 200 nits or more"
        ]
      ]
    },
    "after": [
      "Without a meter, hold a sheet of white paper next to the screen in your usual lighting and lower or raise brightness until the white areas look similar. Let the monitor warm up for a while first."
    ]
  },
  {
    "h": "Choosing a DisplayHDR Tier",
    "table": {
      "head": [
        "Tier",
        "What to expect"
      ],
      "rows": [
        [
          "DisplayHDR 400",
          "The entry tier. Local dimming is not required, so the HDR effect is often modest"
        ],
        [
          "DisplayHDR 600",
          "Requires local dimming, with brighter highlights"
        ],
        [
          "DisplayHDR 1000 and above",
          "Higher peak brightness and stricter requirements"
        ],
        [
          "DisplayHDR True Black",
          "A separate family for panels with very deep blacks, such as OLED"
        ]
      ]
    }
  }
]

export const faqs: Faq[] = [
  [
    "What is the optimal monitor brightness for eye health?",
    "There is no single correct value. Match the screen to your surroundings so white does not glare in a dim room or look gray in a bright one. See an eye care professional if you have ongoing strain or headaches."
  ],
  [
    "How do I calibrate my monitor brightness correctly?",
    "By eye, adjust until white is comfortable and shadow detail is still visible. For a measured result, use a hardware colorimeter with calibration software."
  ],
  [
    "What is DisplayHDR and do I need it?",
    "DisplayHDR is a VESA certification for HDR capability. It matters if you watch HDR films or play HDR games; it makes little difference to ordinary office work."
  ],
  [
    "Why does my monitor brightness change automatically?",
    "Common causes are adaptive brightness in the operating system, an eco or dynamic contrast mode in the monitor menu, and graphics driver power features."
  ],
  [
    "How bright should my monitor be for gaming?",
    "Set it so you can see detail in dark scenes without bright scenes feeling harsh. The right level depends on your room and the game."
  ],
  [
    "What causes screen flickering and how do I fix it?",
    "Some screens dim by switching the backlight rapidly, which a few people notice at low brightness. Raising brightness or using a flicker-free mode can help. Faulty cables and refresh rate settings can also cause flicker."
  ]
]
