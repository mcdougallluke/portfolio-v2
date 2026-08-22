/**
 * All page copy. Register is deliberately flat: fragments over sentences,
 * concrete nouns, no rhetorical closers. If a line reads like a slogan,
 * it does not belong here.
 *
 * VERIFY items are listed in CONTENT-TODO.md.
 */

export const profile = {
  name: 'Luke McDougall',
  role: 'Senior iOS Engineer',
  company: 'Target',
  site: 'lukemcd.dev',
  email: 'luke.e.mcdougall@gmail.com',
  github: 'https://github.com/mcdougallluke',
  linkedin: 'https://www.linkedin.com/in/mcdougallluke/',
  resume: '/resume.pdf',
}

export const hero = {
  name: 'Luke McDougall',
  line: 'iOS · Target',
  body: 'I build features in the Target app.',
  chips: ['Swift', 'SwiftUI', 'UIKit', 'Swift Concurrency'],
}

export const work = {
  eyebrow: 'Work',
  title: 'Target',
  meta: 'Senior iOS Engineer',
  appStore: 'https://apps.apple.com/us/app/target/id297430070',

  scope: [
    'Guest facing features in the flagship iOS app',
    'SwiftUI and UIKit surfaces in a large multiteam codebase',
    'Rendering and scroll performance in list-heavy screens',
    'Server-driven content',
  ],

  constraints: [
    {
      label: 'Scale',
      detail:
        'A flagship retail app across a wide spread of devices and iOS versions. Rare edge cases show up in volume.',
    },
    {
      label: 'Shared surfaces',
      detail:
        'Many teams ship into the same screens. Changes have to hold up inside code other people own.',
    },
    {
      label: 'Server-driven',
      detail:
        'Much of what renders is decided server-side and arrives after layout. It has to land without shifting what is already on screen.',
    },
    {
      label: 'Staged rollout',
      detail:
        'Behind a flag, measured against a control, reversible without a release.',
    },
  ],
}

export const stack = {
  eyebrow: 'Stack',
  groups: [
    {
      name: 'iOS',
      icon: 'swift',
      items: ['Swift', 'SwiftUI', 'UIKit', 'Swift Concurrency', 'TCA', 'SPM'],
    },
    {
      name: 'Performance',
      icon: 'gauge',
      items: [
        'Instruments',
        'Hitch analysis',
        'Prefetch',
        'Image pipelines',
        'Launch time',
        'Memory',
      ],
    },
    {
      name: 'Product',
      icon: 'flask',
      items: [
        'A/B experiments',
        'Feature flags',
        'Phased rollout',
        'Analytics',
        'Accessibility',
      ],
    },
    {
      name: 'Backend & tooling',
      icon: 'server',
      items: [
        'REST',
        'GraphQL',
        'CI/CD',
        'XCTest',
        'Swift Testing',
        'Snapshot tests',
      ],
    },
  ],
}

export const about = {
  eyebrow: 'About',
  paragraphs: [
    'Senior iOS engineer at Target, working on the Target app.',
    'Before iOS: web, backend, and a stretch of game development in Unity. Computer science degree. The range still comes in handy when the problem turns out to be upstream of the app.',
  ],
  facts: [
    { k: 'Now', v: 'Senior iOS Engineer · Target' },
    { k: 'Stack', v: 'Swift, SwiftUI, UIKit, TCA' },
    { k: 'Degree', v: 'B.S. Computer Science' },
    { k: 'Based in', v: 'Minneapolis, MN' },
  ],
}

export const contact = {
  title: 'Contact',
  lede: 'Email is usually fastest. The form goes to the same inbox.',
  formAction: 'https://getform.io/f/3df71d89-e8e5-42d2-ba6a-b5ec849d7264',
}
