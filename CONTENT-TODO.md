# Before you deploy

Things I could not verify. Everything else on the site is drawn from what you
told me. All copy lives in `src/data/content.js`.

## Must verify

- [ ] **App Store URL.** `work.appStore` points at
      `https://apps.apple.com/us/app/target/id297430070`. I could not confirm this
      ID. Open it and check it resolves to the Target app before deploying.

- [ ] **Location.** `about.facts` says *Minneapolis, MN*. I inferred this from
      Target HQ — correct it if you're remote or elsewhere.

- [ ] **Résumé.** `public/resume.pdf` is the file from the 2023 commit. It almost
      certainly predates the senior title and your current work. Replace it.

- [ ] **Contact form endpoint.** Carried over the existing getform.io ID from the
      old site. Send yourself a test message to confirm it still routes to you.

- [ ] **Email.** Site uses `luke.e.mcdougall@gmail.com` (from the old site). Your
      git config uses `mcdougallluke211@gmail.com`. Pick whichever you want public.

## Worth adding

- [ ] **Years of experience.** Nothing on the site states how long you've been
      doing iOS or how long you've been at Target, because I don't know. A line in
      `about.paragraphs` or a new entry in `about.facts` would strengthen it.

- [ ] **Anything concrete about your Target work.** The Work section is honest
      but deliberately general — it describes the app and its constraints rather
      than a specific thing you shipped. If there's anything publicly shareable —
      a feature area you own, a framework you wrote, a measurable win you're
      allowed to quote — it belongs in `work.scope`. Single highest-value edit.

      Note: sub-team detail was intentionally removed. The site says you're a
      senior iOS engineer on the Target app and stops there.

- [ ] **The Target app tile** in `src/components/Work.jsx` is a hand-drawn
      bullseye approximation, not the real app icon. Swap in the actual icon if
      you'd rather, or keep it neutral.

## Deliberately removed

Cut per your call — the five 2023 web/Unity projects (Promptopia, Todo, Hospital
Simulator, Go Movies CRUD, Paper Cuts), along with `src/assets/` and the old
`src/data/data.js`. They're still in git history at `2cc78e2` if you want any back.

Also removed, as unused dependencies: `typewriter-effect`, `grapheme-splitter`,
`react-scroll`, `react-icons`, `web-vitals`, and the three `@testing-library/*`
packages (there were no tests).
