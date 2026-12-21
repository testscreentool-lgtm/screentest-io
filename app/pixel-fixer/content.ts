import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What Causes Stuck Pixels and Can They Be Fixed?",
    "p": [
      "Each pixel is made of red, green and blue sub-pixels. If one stops switching properly and stays lit, you see a dot of that colour. This is a stuck pixel.",
      "Rapidly changing colours over the spot sometimes helps a stuck pixel respond again. It does not always work, we have no reliable success rate to quote, and a pixel can stick again. A dead pixel, which stays dark, is very unlikely to be helped."
    ]
  },
  {
    "h": "How Do I Use a Pixel Fixer Effectively?",
    "list": [
      "Confirm the pixel is stuck using the stuck pixel test. Dust can look like a fault.",
      "Read the flashing light warning and start only if it is safe for you and anyone nearby.",
      "Drag the flashing square over the pixel, or focus it and use the arrow keys.",
      "Do not watch the flashing area. Look away and check back later.",
      "Stop with the Stop button or the Esc key, then check the pixel on a solid colour."
    ],
    "after": [
      "People commonly run it for anything from a few minutes to half an hour or more. Stop if the screen becomes unusually warm. Running it on an OLED screen for long periods is not advisable."
    ]
  },
  {
    "h": "When to Contact the Manufacturer Instead",
    "p": [
      "If the dot remains, check the return period and warranty before trying anything physical. Pressing or rubbing the panel can cause further damage and may void the warranty, so we do not recommend it. Repair prices vary widely by device and region; ask the manufacturer or a repair shop for a quote."
    ]
  }
]

export const faqs: Faq[] = [
  [
    "Can you really fix stuck pixels with software?",
    "Sometimes. Rapid colour changes may help a stuck pixel recover, but there is no guarantee. Dead pixels are very unlikely to respond."
  ],
  [
    "How long should I run a pixel fixer?",
    "There is no proven duration. Many people try short runs and check in between. Stop if nothing changes after a reasonable attempt."
  ],
  [
    "How much does professional pixel repair cost?",
    "It usually means replacing the panel, and prices depend on the device and where you live. Get a quote, and check warranty cover first."
  ],
  [
    "What’s the difference between stuck and dead pixels?",
    "A stuck pixel stays lit in a colour. A dead pixel stays dark."
  ],
  [
    "Will stuck pixels spread across my screen?",
    "A single stuck pixel does not spread. If more appear over time, contact the manufacturer because the panel may be faulty."
  ],
  [
    "Should I try the pressure method to fix stuck pixels?",
    "We do not recommend it. Pressure can damage the panel and may void your warranty."
  ]
]
