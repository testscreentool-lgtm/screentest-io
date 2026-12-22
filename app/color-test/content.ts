import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What an RGB Screen Color Test Shows",
    "p": [
      "This test fills the screen with red, green, blue, cyan, magenta, yellow, black, white and gray so you can spot tint, patchiness and defective pixels by eye.",
      "It is a visual check, not a measurement. A browser cannot read the light your screen emits, so it cannot tell you your colour accuracy, Delta E or gamut coverage."
    ]
  },
  {
    "h": "How to Test Color by Eye",
    "list": [
      "Turn off night light, blue light filters and vivid picture modes.",
      "Let the screen warm up for a few minutes and view it head on.",
      "On each colour, look for areas that are darker, lighter or a different shade.",
      "On white and gray, look for a yellow, pink, green or blue cast.",
      "Comparing two screens side by side makes differences easier to see, though it does not show which one is correct."
    ]
  },
  {
    "h": "What to Check for Each Color",
    "table": {
      "head": [
        "Screen",
        "Look for"
      ],
      "rows": [
        [
          "Red, green, blue",
          "Even colour, and dots that stay dark or show another colour"
        ],
        [
          "Cyan, magenta, yellow",
          "Patches where the mix shifts toward one of its two colours"
        ],
        [
          "White",
          "Tint and uneven brightness"
        ],
        [
          "Gray",
          "Colour cast and cloudy areas"
        ],
        [
          "Black",
          "Lit pixels and light leaking from the edges"
        ]
      ]
    },
    "after": [
      "The exact shade you see depends on your screen, its settings, browser colour management and room light."
    ]
  },
  {
    "h": "Color Accuracy, Delta E and Calibration",
    "p": [
      "Delta E is a number describing how far a displayed colour is from its reference. Smaller is closer. It can only be obtained with a colorimeter or spectrophotometer reading the screen.",
      "If you edit photos, video or print work, calibrate with a hardware colorimeter and set the colour space (for example sRGB) that your work targets. For everyday use, choosing an accurate or sRGB picture mode in the monitor menu is a sensible start."
    ]
  },
  {
    "h": "Common Color Problems You Can Spot",
    "table": {
      "head": [
        "What you notice",
        "Possible cause",
        "What to try"
      ],
      "rows": [
        [
          "Colors look too vivid, red looks neon",
          "Wide-gamut screen showing sRGB content",
          "Select the sRGB mode in the monitor menu"
        ],
        [
          "White looks yellow or orange",
          "Warm color temperature or night light",
          "Turn off night light; choose a 6500K or neutral setting"
        ],
        [
          "White looks blue",
          "Cool color temperature",
          "Choose a warmer or 6500K setting"
        ],
        [
          "Grays have a green or pink cast",
          "Picture mode or calibration",
          "Reset the picture mode, then calibrate if needed"
        ]
      ]
    }
  },
  {
    "h": "How to Calibrate for Better Color Accuracy",
    "list": [
      "Let the monitor warm up for about 30 minutes.",
      "Reset picture settings and choose the sRGB or standard mode.",
      "Work in your usual room lighting.",
      "Attach a hardware colorimeter and follow the calibration software.",
      "Save the profile and repeat the calibration from time to time."
    ]
  },
  {
    "h": "Reading Delta E Results",
    "p": [
      "If your calibration report or a review lists Delta E, lower is better. As a rough guide, for the common Delta E 2000 formula, values around 1 are very hard to see and around 2 are good for most color work, and well above that becomes noticeable side by side. This page cannot measure Delta E."
    ]
  }
]

export const faqs: Faq[] = [
  ["How do I calibrate colors on Windows, a Mac or a TV?", "Windows includes a calibration wizard (search for “Calibrate display color”), and macOS lets you choose a color profile in System Settings > Displays, and TVs have picture-mode and white-balance settings in the menu. These adjust by eye. For a measured result, use a hardware colorimeter."],
  ["Can I use this as a TV color test?", "Yes. Open the page in the TV browser or connect a laptop. TV picture modes change colours strongly, so note which mode you used. The patterns are for checking by eye and do not calibrate the TV."],
  [
    "What is an RGB color test?",
    "It shows red, green, blue and mixed colours full screen so you can look for obvious tint, patches or defects by eye. It does not measure color accuracy; accuracy figures require a hardware meter."
  ],
  [
    "How do I know if my display has good color accuracy?",
    "By eye you can only tell whether colours look even and neutral gray looks neutral. To know how accurate it is, measure it with a colorimeter."
  ],
  [
    "Why test multiple colors instead of just RGB?",
    "Mixed colours and grays can reveal a cast or uneven area that is hard to see on a single primary."
  ],
  [
    "What causes color inaccuracy in displays?",
    "Common causes include picture modes, colour temperature settings, a wide-gamut screen showing sRGB content without colour management, graphics driver output range, ageing and room lighting."
  ],
  [
    "Do I need to calibrate my monitor for accurate colors?",
    "If colour matters to your work, yes, with a hardware colorimeter. For general use an sRGB or standard picture mode is often enough."
  ],
  [
    "What is Delta E and why does it matter?",
    "Delta E describes the difference between a shown colour and the intended one. Lower is better. It is measured with hardware, not judged in a browser."
  ]
]
