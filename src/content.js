// Everything on the page lives here.

export const me = {
  name: 'Luke McDougall',
  bio: [
    'Software engineer in Minneapolis.',
    'I work on ads in the Target iOS app and build things on the side, lately a lot of Minecraft projects.',
  ],
  links: [
    { label: 'Email', href: 'mailto:luke.e.mcdougall@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/mcdougallluke' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mcdougallluke/' },
    { label: 'Resume', href: '/resume.pdf' },
  ],
}

// Click a project to open it. `details` and `link` show up when it's open.
// Add `image: '/file.png'` (file in public/) to show a screenshot too.
export const projects = [
  {
    name: 'Quiet Air',
    year: '2026',
    summary: 'Cleans up Minecraft console spam',
    details:
      'Minecraft servers can print "Player standing on air, force-sending blocks below" over and over. This plugin silences it so the console is readable again.',
    stack: 'Java',
    link: 'https://github.com/mcdougallluke/quiet-air',
  },
  {
    name: 'Block Shuffle',
    year: '2025',
    summary: 'A Minecraft minigame plugin',
    details:
      "Everyone gets assigned a random block. You race to find it and stand on it before the timer runs out. Whoever doesn't make it is eliminated.",
    stack: 'Java',
    link: 'https://github.com/mcdougallluke/BlockShuffle',
  },
]

// Empty rows shown under the projects until you fill them.
export const placeholders = 2
