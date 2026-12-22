import type { Faq, Section } from '../../components/Article'

export const sections: Section[] = [
  {
    "h": "What Causes Stuck Pixels and Can They Be Fixed?",
    "p": [
      "Each pixel is made of red, green and blue sub-pixels. If one stops switching properly and stays lit, you see a dot of that colour. This is a stuck pixel.",
      "Changing the colour shown over the spot sometimes helps a stuck pixel respond again. It does not always work, we have no reliable success rate to quote, and a pixel can stick again. A dead pixel, which stays dark, is very unlikely to be helped.",
      "This pixel fixer does not flash. Rapid flashing can trigger seizures in people with photosensitive epilepsy, and we could not show that a flashing mode meets WCAG 2.2 success criterion 2.3.1 (no more than three flashes in any one second). So the patch changes colour only when you ask, at most once a second. That is gentler than flashing tools and may also be less likely to work."
    ]
  },
  {
    "h": "How Do I Use a Pixel Fixer Effectively?",
    "list": [
      "Confirm the pixel is stuck using the stuck pixel test. Dust can look like a fault.",
      "Launch the tool. A black field opens with a small coloured patch.",
      "Drag the patch over the pixel, or focus it and use the arrow keys.",
      "Press Next colour, or Enter or Space on the patch, to step through red, green, blue, white and black. Changes are limited to one a second.",
      "Step through the colours a few times, then press Exit or Esc and check the pixel on a solid colour."
    ],
    "after": [
      "People commonly try this for a few minutes at a time and then check the pixel. Stop if the screen becomes unusually warm. Leaving bright patches on an OLED screen for long periods is not advisable."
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
    "Why doesn't this pixel fixer flash rapidly like others?",
    "Rapid flashing can trigger seizures in people with photosensitive epilepsy. WCAG 2.2 criterion 2.3.1 allows no more than three flashes in any one second unless the flash is below set thresholds, and a browser page cannot know the screen size, viewing distance or colours well enough to prove that. So this tool changes colour only when you ask, at most once a second."
  ],
  [
    "Can you really fix stuck pixels with software?",
    "Sometimes. Changing the colour over a stuck pixel may help it recover, but there is no guarantee. Dead pixels are very unlikely to respond."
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
    "A stuck pixel does not normally spread. If more appear over time, contact the manufacturer because the panel may be faulty."
  ],
  [
    "Should I try the pressure method to fix stuck pixels?",
    "We do not recommend it. Pressure can damage the panel and may void your warranty."
  ]
]
