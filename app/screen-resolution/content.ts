import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What Is a Good Screen Resolution?",
    "p": [
      "It depends on screen size and how far away you sit. More pixels on the same size of screen give sharper text."
    ],
    "table": {
      "head": [
        "Resolution",
        "Common name",
        "Often used on"
      ],
      "rows": [
        [
          "1920 × 1080",
          "Full HD, 1080p",
          "21 to 25 inch monitors and laptops"
        ],
        [
          "2560 × 1440",
          "QHD, 1440p",
          "27 inch monitors"
        ],
        [
          "3440 × 1440",
          "Ultrawide QHD",
          "34 inch ultrawide monitors"
        ],
        [
          "3840 × 2160",
          "4K UHD",
          "27 to 32 inch monitors and TVs"
        ]
      ]
    }
  },
  {
    "h": "How Do I Check My Screen Resolution?",
    "p": [
      "The tool above estimates it from the screen size and pixel ratio your browser reports. Browser zoom and operating system scaling can change the estimate, so set zoom to 100 percent.",
      "To confirm the setting, open Settings, System, Display in Windows, or System Settings, Displays on a Mac, and compare it with the native resolution in your screen’s specifications."
    ]
  },
  {
    "h": "How Is Pixel Density (PPI) Calculated?",
    "p": [
      "PPI is the diagonal length in pixels divided by the diagonal length in inches. A browser cannot know the physical size of your screen, so enter it in the calculator above.",
      "Example: a 24 inch 1920 × 1080 screen has a pixel diagonal of about 2203, which gives about 92 PPI. A 27 inch 2560 × 1440 screen gives about 109 PPI."
    ]
  },
  {
    "h": "What Is the Difference Between Resolution and Screen Size?",
    "p": [
      "Resolution is the number of pixels. Screen size is the physical diagonal. The same resolution looks less sharp on a larger screen because each pixel is bigger."
    ]
  },
{
  h: 'Why the Number May Differ From Your Screen’s Specification',
  p: ['The browser does not read the panel directly. The estimate can differ from the native resolution when:'],
  list: [
    'Browser zoom is not set to 100 percent.',
    'The operating system uses a scaled display mode, which is common on laptops and Macs.',
    'The computer is set to a lower resolution than the panel supports.',
    'The browser window is on a different monitor from the one you meant to check.',
  ],
}
]

export const faqs: Faq[] = [
  [
    "What is a good screen resolution?",
    "1080p suits many screens up to about 25 inches, 1440p suits about 27 inches, and 4K gives the sharpest text on larger screens. Viewing distance matters too."
  ],
  [
    "How do I check my screen resolution?",
    "Use your operating system’s display settings. A browser can estimate it from the values it is given."
  ],
  [
    "What’s the difference between resolution and screen size?",
    "Resolution is the pixel count. Screen size is the physical diagonal. Together they determine pixel density."
  ]
]
