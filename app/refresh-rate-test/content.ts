import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "How This Refresh Rate Test Works",
    "p": [
      "The page counts how often your browser draws a new frame and shows the result as an estimated refresh rate. Browsers normally draw in step with the screen, so this is a good indication, but it is not a hardware measurement.",
      "The reading can be lower than your monitor’s setting if the tab is in the background, the computer is busy, battery saver is on, or the browser limits frame rate. With several monitors, keep the window entirely on the one you are testing."
    ]
  },
  {
    "h": "Why Is My 144Hz Monitor Stuck at 60Hz?",
    "p": [
      "Most often the operating system is still set to 60Hz, or the cable, port or adapter cannot carry the higher rate at your resolution. Check these in order."
    ],
    "list": [
      "Operating system: in Windows open Settings, System, Display, Advanced display and choose the refresh rate. On a Mac, open System Settings, Displays.",
      "Cable and port: use DisplayPort, or an HDMI version that supports your resolution and refresh rate on both the monitor and the computer.",
      "Monitor menu: some monitors need a setting enabled for high refresh rates.",
      "Graphics driver: update it and check the refresh rate in its control panel.",
      "Docks and adapters: these can limit bandwidth. Try a direct connection."
    ]
  },
  {
    "h": "Which Cable Supports High Refresh Rates?",
    "sources": [["HDMI Licensing Administrator","https://www.hdmi.org/"],["VESA, publisher of DisplayPort","https://vesa.org/"]],
    "table": {
      "head": [
        "Connection",
        "General guidance"
      ],
      "rows": [
        [
          "DisplayPort 1.2 or later",
          "Suitable for 144Hz at 1080p and 1440p"
        ],
        [
          "DisplayPort 1.4",
          "Higher rates and 4K, sometimes using compression"
        ],
        [
          "HDMI 1.4",
          "Limited: high refresh rates only at lower resolutions"
        ],
        [
          "HDMI 2.0",
          "Up to 144Hz at 1440p on many devices; 60Hz at 4K"
        ],
        [
          "HDMI 2.1",
          "Suitable for 4K at 120Hz and above"
        ]
      ]
    },
    "after": [
      "What you actually get also depends on the monitor, the computer’s ports and settings. Check the specifications of both."
    ]
  },
  {
    "h": "How to Test a 144Hz, 240Hz or 360Hz Monitor",
    "p": [
      "Set the high refresh rate in your operating system first, then keep this tab visible and in front on the monitor you are testing. A reading close to the rate you selected means the browser is drawing at that speed. A reading near 60Hz on a faster monitor points to a setting, cable or browser limit."
    ],
    "list": [
      "Plug the monitor into the graphics card, not a motherboard port, on a desktop with a separate card.",
      "Select 240Hz or 360Hz in Windows Advanced display settings; it is not always chosen automatically.",
      "Turn on the high refresh or overclock mode in the monitor menu if your model has one.",
      "Plug in a laptop and turn off battery saver, which can lower the frame rate.",
      "Close heavy applications and try a second browser if the number looks low."
    ]
  },
  {
    "h": "Refresh Rates and Frame Times",
    "p": [
      "A higher refresh rate shows a new frame more often. Frame time is 1000 divided by the refresh rate."
    ],
    "table": {
      "head": [
        "Refresh rate",
        "Time per frame",
        "Commonly found on"
      ],
      "rows": [
        [
          "60Hz",
          "16.7 ms",
          "Office monitors, TVs, many laptops"
        ],
        [
          "75Hz",
          "13.3 ms",
          "Entry-level monitors"
        ],
        [
          "120Hz",
          "8.3 ms",
          "Consoles, TVs, phones and tablets"
        ],
        [
          "144Hz / 165Hz",
          "6.9 ms / 6.1 ms",
          "Gaming monitors and laptops"
        ],
        [
          "240Hz / 280Hz",
          "4.2 ms / 3.6 ms",
          "Competitive gaming monitors"
        ],
        [
          "360Hz and above",
          "2.8 ms or less",
          "Specialist esports monitors"
        ]
      ]
    }
  },
  {
    "h": "Cables for 240Hz and 360Hz",
    "table": {
      "head": [
        "Target",
        "What is usually needed"
      ],
      "rows": [
        [
          "1080p at 240Hz",
          "DisplayPort 1.2 or later, or HDMI 2.0 where the monitor supports it"
        ],
        [
          "1440p at 240Hz",
          "DisplayPort 1.4 or HDMI 2.1"
        ],
        [
          "1080p at 360Hz",
          "DisplayPort 1.4 or HDMI 2.1"
        ],
        [
          "4K at 144Hz or higher",
          "DisplayPort 1.4 with compression, DisplayPort 2.1 or HDMI 2.1"
        ]
      ]
    },
    "after": [
      "Use the cable supplied with the monitor or a certified one. An older HDMI cable is a common reason for a low refresh rate. The monitor manual lists the rate supported on each port."
    ]
  }
]

export const faqs: Faq[] = [
  ["Is this a monitor hertz test or an FPS test?", "It is a monitor hertz test. It estimates how many frames your browser draws per second, which usually matches the refresh rate. It is not a game FPS test: games can run below or above the refresh rate."],
  [
    "How do I test my monitor’s refresh rate?",
    "Keep this tab visible, start the test and wait a few seconds for the number to settle. It reports how often the browser draws frames."
  ],
  [
    "Why is my 144Hz monitor stuck at 60Hz?",
    "Usually the operating system setting, the cable or port, a monitor menu option, the graphics driver or an adapter."
  ],
  [
    "What cable do I need for 144Hz?",
    "DisplayPort 1.2 or later is a safe choice for 1080p and 1440p. With HDMI, check the version supported at both ends."
  ],
  [
    "How do I enable 144Hz in Windows?",
    "Open Settings, System, Display, Advanced display, select the monitor and pick the refresh rate. If it is missing, check the cable, port and driver."
  ],
  [
    "Is 144Hz worth it over 60Hz?",
    "A frame lasts about 6.9 milliseconds at 144Hz against 16.7 at 60Hz, so motion and cursor movement look smoother. It helps most in games."
  ],
  [
    "What’s the difference between 144Hz and 240Hz?",
    "A frame lasts about 4.2 milliseconds at 240Hz against 6.9 at 144Hz. The improvement is smaller than from 60Hz to 144Hz."
  ],
  [
    "How do I run a 240Hz test?",
    "Set 240Hz in your display settings, keep this tab visible and start the test. A result close to 240 means the browser is drawing at that rate."
  ],
  [
    "Can I test a 360Hz monitor in a browser?",
    "Often yes, if the operating system is set to 360Hz and the browser draws at the display rate. A lower reading can be a browser or power setting limit, so check another browser before blaming the monitor."
  ]
]
