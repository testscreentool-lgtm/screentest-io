import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "Why Should You Run a White Screen Test?",
    "p": [
      "A white screen test shows dark pixels, dirt, colour tint and uneven brightness that are hard to notice on colourful or dark content.",
      "It complements the black screen test: white reveals pixels that fail to light up, black reveals pixels that fail to switch off. Run both."
    ]
  },
  {
    "h": "How Long Should You Run a White Screen Test?",
    "p": [
      "Usually a minute or two. Check one area at a time and move on once you have covered the whole panel."
    ],
    "list": [
      "Wipe the screen with a soft, dry microfibre cloth.",
      "Set your usual brightness, then try it a little higher.",
      "Check each quarter, then the centre, then the edges.",
      "Move your head slightly: tint that changes with angle is often viewing-angle behaviour."
    ]
  },
  {
    "h": "What Should You Look For During White Screen Testing?",
    "table": {
      "head": [
        "What you see",
        "Likely cause",
        "What to do"
      ],
      "rows": [
        [
          "A tiny black or dark dot that never moves",
          "Dead pixel or trapped dust",
          "Wipe the screen; if it stays, check the warranty"
        ],
        [
          "A yellow, pink or blue cast on part of the screen",
          "Uneven backlight or panel tint",
          "Check the colour temperature setting first"
        ],
        [
          "Cloudy or shadowed patches",
          "Uneven brightness, often called dirty screen effect",
          "Compare on a gray screen at normal brightness"
        ],
        [
          "Faint shapes of icons or taskbars",
          "Image retention or burn-in",
          "Turn the screen off for a while and test again"
        ]
      ]
    }
  },
  {
    "h": "What This Test Cannot Measure",
    "p": [
      "You are judging uniformity and tint by eye. The page cannot measure brightness, colour temperature or percentage variation. A colorimeter is needed for those figures. Phone night modes, adaptive brightness and blue light filters also change what you see, so turn them off while testing."
    ]
  },
  {
    "h": "How to Do a White Screen Test Properly",
    "p": [
      "The full screen white background test below works on monitors, laptops, phones and TVs. A plain white background also makes dust and smears easy to see while you clean the screen."
    ],
    "list": [
      "Start the test so the white covers the whole screen.",
      "Check once at high brightness to find dark dots, then at your normal brightness to judge uniformity.",
      "Give your eyes a few seconds to adjust.",
      "Look at the top left, top right, bottom left, bottom right and then the centre.",
      "Compare the corners with the centre.",
      "Photograph anything you find while you can still return the screen."
    ]
  },
  {
    "h": "Using a White Screen Online as a Light, Backdrop or Tracing Surface",
    "p": ["This page fills the screen with pure white, so it also works as a simple blank white screen online for other jobs. It is a plain white display, not a calibrated light source."],
    "list": ["As a light: raise the brightness for a soft fill light on a video call or a small photo. Brightness and tint vary by display, so check the result on camera. A phone screen is much dimmer than a torch and uses battery quickly.","With a projector: send this page to the projector to check for dust spots, uneven brightness and colour tint across the image. A white screen for a projector shows the whole optical path, not only the display.","At 4K or any native resolution: set the display to its native resolution first, then start the test. The white fills the screen at that resolution.","For tracing: lay thin paper on a clean, flat screen and press lightly, because pressure can mark a panel.","On a Mac, Windows PC, phone or TV: no app is needed. Open the page in the browser and start the test."]
  },
  {
    "h": "Common White Screen Defects",
    "table": {
      "head": [
        "Defect",
        "How it looks",
        "What you can do"
      ],
      "rows": [
        [
          "Dead pixel",
          "A tiny black dot that never moves",
          "Check the warranty pixel policy"
        ],
        [
          "Dust or dirt",
          "A speck that moves or wipes away",
          "Clean with a dry microfibre cloth"
        ],
        [
          "Yellow or pink tint",
          "A colour cast over part or all of the panel",
          "Check night light and colour temperature settings first"
        ],
        [
          "Dirty screen effect",
          "Faint patches or bands, easiest to see when content scrolls",
          "Contact the seller if it distracts you"
        ],
        [
          "Pressure mark",
          "A pale or dark blotch after the screen was squeezed or knocked",
          "Contact the manufacturer or a repair shop"
        ]
      ]
    }
  },
  {
    "h": "White Screen Test on a Phone, Tablet or TV",
    "p": [
      "On a phone or tablet, turn off automatic brightness, night light and colour adaptation features first, and remove a screen protector before judging a mark if you can. Some mobile browsers keep their address bar visible instead of going fully full screen.",
      "On a TV, open this page in the TV browser or connect a laptop. TV picture modes change tint strongly, so note which mode you used."
    ]
  },
  {
    "h": "White Screen Test or Black Screen Test?",
    "table": {
      "head": [
        "Look for",
        "Use"
      ],
      "rows": [
        [
          "Dead (dark) pixels, dirt, tint, dirty screen effect",
          "White screen"
        ],
        [
          "Stuck or hot pixels, backlight bleed, IPS glow",
          "Black screen"
        ],
        [
          "Red, green or blue sub-pixel faults",
          "Colour test"
        ]
      ]
    }
  }
]

export const faqs: Faq[] = [
  ["Can I use a white screen as a light?", "Yes, as a soft fill light for a short time. Raise the brightness and check how it looks on camera. It is much weaker than a real lamp, and a very bright screen uses battery and warms the display."],
  [
    "How long should I run a white screen test?",
    "Usually a minute or two, or as long as it takes to check each area of the screen carefully."
  ],
  [
    "What should I look for on a white screen test?",
    "Dark dots that never move, coloured tint, cloudy patches and uneven brightness across the panel."
  ],
  [
    "Why do I see dark spots on a white screen?",
    "Common causes are dead pixels, dust on or under the surface, and pressure or impact damage. Wipe the screen first to rule out surface dirt."
  ],
  [
    "Is white or black screen test more important?",
    "They find different things, so use both. White shows dark defects and tint; black shows lit pixels and backlight bleed."
  ],
  [
    "When should I test my new display with white screen?",
    "As soon as you receive it, while the seller’s return period is still open. Photograph anything you find."
  ]
]
