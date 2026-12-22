import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What Causes OLED Burn-in?",
    "p": [
      "OLED pixels make their own light and wear as they are used. If some pixels work harder than others for a long time, for example under a taskbar, channel logo or game display, a faint ghost of that shape can remain. This wear is permanent.",
      "Temporary image retention is different: it fades after the content changes or the screen is off for a while."
    ]
  },
  {
    "h": "How Long Does It Take for OLED Burn-in to Occur?",
    "p": [
      "There is no dependable number of hours. It varies with the panel, brightness, content, temperature and the protection features of the device. More time showing the same bright, static content means more risk."
    ]
  },
  {
    "h": "Can OLED Burn-in Be Prevented?",
    "p": [
      "You can lower the risk but not remove it. Moving patterns like the one on this page avoid holding a static image while a screen is idle. They do not reverse existing burn-in, and turning the screen off is at least as protective."
    ],
    "list": [
      "Let the screen sleep after a few idle minutes.",
      "Use only as much brightness as you need.",
      "Auto-hide the taskbar or dock and vary what stays on screen.",
      "Leave the maker’s pixel shift and panel care features enabled.",
      "Follow the maintenance advice in your manual."
    ]
  },
  {
    "h": "Burn-in Test: How to Check, and Can It Be Fixed?",
    "p": ["To check for burn-in, show a solid gray or white full screen and look for faint shapes of a taskbar, logo or HUD. If the shapes fade after the screen has rested, it was image retention. If they stay, it is likely burn-in.","Worn OLED pixels generally cannot be restored. Some devices offer a panel care or refresh routine in the settings menu, which you can use as the manual describes. Videos and apps that promise a screen burn-in fix do not repair worn pixels."]
  },
  {
    "h": "Does the Warranty Cover Burn-in?",
    "p": [
      "Some manufacturers cover it on some models and many exclude it. Check the written warranty for your device before relying on it."
    ]
  }
]

export const faqs: Faq[] = [
  ["Can screen burn-in be fixed?", "Permanent OLED burn-in generally cannot be reversed. Temporary image retention fades with rest. Use your device’s own panel care routine if it has one, and check the warranty."],
  [
    "What causes OLED burn-in?",
    "Uneven wear: pixels showing the same bright, static content for long periods age faster than the rest."
  ],
  [
    "How long does it take for OLED burn-in to occur?",
    "It cannot be predicted reliably. It depends on the panel, brightness, content and protection features."
  ],
  [
    "Can OLED burn-in be prevented?",
    "The risk can be reduced with screen sleep, moderate brightness, varied content and built-in care features. No method removes it."
  ],
  [
    "Is burn-in covered under warranty?",
    "It depends on the manufacturer and model. Read your warranty terms."
  ],
  [
    "Should I avoid OLED displays because of burn-in?",
    "Not necessarily. Consider how much static content you will show and whether the warranty covers burn-in."
  ]
]
