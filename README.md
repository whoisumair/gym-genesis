![Gym Genesis](thumbnail.svg)

# Gym Genesis — Gym Management

**Live:** https://whoisumair.github.io/gym-genesis/

Gym Genesis was my university gym-management project: members, membership plans, attendance and revenue in one place instead of a paper register.

This web version lets anyone try the platform live in a browser:

- Dashboard stats: total members, plan revenue, total and average check-ins
- Add members with plan (monthly to yearly, in PKR) and training goal
- One-tap attendance check-in per member
- Live search by name or goal
- Sample members are clearly labelled; data stays in the visitor's browser

## Tech

HTML, CSS and vanilla JavaScript. Dashboard maths lives in a pure `summarise()` function with unit tests. Deployed on GitHub Pages from the `main` branch. A production version would put members behind an API with PostgreSQL/Firebase and staff logins.

```bash
npx serve .   # open the project
node test.js  # run dashboard tests
```

Built by [Umair Saeed](https://github.com/whoisumair).
