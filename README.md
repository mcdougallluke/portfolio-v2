# lukemcd.dev

My personal site. React + Vite, hosted on Vercel.

All the words and projects live in `src/content.js`. Styles are in `src/styles.css`.

```bash
npm install
npm run dev       # local site at http://localhost:5173
```

## Branches

| Branch | What it is | Where it shows up |
|---|---|---|
| `main` | **Production.** Only changes when you deploy. | lukemcd.dev |
| `dev` | **Staging.** Pull requests merge here. | Vercel preview URL for `dev` |
| anything else | A feature branch for one change. | Its own Vercel preview URL |

Work flows one way: **feature branch → `dev` → `main`**.

## Making a change

```bash
git checkout dev
git pull
git checkout -b my-change        # name it after what you're doing
```

Edit, check it with `npm run dev`, then:

```bash
git add -A
git commit -m "Describe the change"
git push -u origin my-change
gh pr create --fill              # opens a PR into dev
```

Vercel comments on the PR with a preview link. When it looks right, merge the PR
on GitHub. The `dev` preview updates on its own.

## Deploying to production

When `dev` is ready to go live:

```bash
npm run deploy
```

That starts the **Deploy to production** GitHub Action, which copies `dev` onto
`main`. Vercel publishes lukemcd.dev a minute later. You can also start it from
the repo's Actions tab on GitHub.

`main` is locked: nobody can push to it, force-push it or delete it. The Action
is the only thing allowed to update it. It never overwrites anything: if `main`
somehow has changes `dev` doesn't, it stops with an error instead.

## Undoing a bad deploy

In Vercel, open the project → Deployments, pick the last good production
deployment and choose **Promote to Production**. The site rolls back
instantly. Then fix the problem on `dev` and deploy again.
