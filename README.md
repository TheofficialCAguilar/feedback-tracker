# Cafe Drink Vote (React Feedback Tracker)

A single-page React app that tallies votes for three drinks (Espresso, Latte,
Cold Brew) and shows live statistics. It's themed after my NYC Cafe Analytics
project.

- Live site: _add your Vercel link here_
- Built with React and Vite

## Run it locally

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## How it meets the requirements

| Requirement | Where |
| --- | --- |
| Multiple components | `Button`, `StatisticLine`, `Statistics` in `src/components/`, used by `App` |
| `useState` for 3+ categories | `App.jsx` holds `espresso`, `latte`, and `coldBrew` |
| Props pass state down | `App` passes the counts to `Statistics`, which passes values to `StatisticLine` |
| Event handlers passed as props | `voteEspresso`, `voteLatte`, `voteColdBrew` are written in `App` and passed to `<Button handleClick={...} />`. `Button` has no state. |
| Conditional rendering | `Statistics` shows "No data collected yet" until the total is above 0 |

## Project structure

```
src/
  App.jsx                    parent: state + handlers
  App.css, index.css         styles
  main.jsx                   mounts <App /> into the page
  components/
    Button.jsx               label + click handler from props
    StatisticLine.jsx        one row: text + value
    Statistics.jsx           totals, shares, favorite, empty message
```

## Deploy to Vercel

1. Push this folder to a public GitHub repo.
2. On vercel.com, choose **Add New > Project** and import the repo.
3. Vercel detects Vite automatically (build command `npm run build`, output
   folder `dist`). Click **Deploy**.
4. Paste the live link into this README and into the submission portal.

## Talking points for the live presentation

- **State:** "The counts live in `App` with `useState`, one per drink. When a
  button is clicked, the setter runs, React re-renders `App`, and the new
  numbers flow down to the children."
- **Props:** "Data flows one way, down. `App` gives `Statistics` the three
  counts. `Statistics` gives each `StatisticLine` a label and a value."
- **Event handlers:** "`Button` is reusable and has no state. It just calls
  whatever `handleClick` it was given. The logic stays in `App`, the one place
  that owns the data."
- **Conditional rendering:** "If the total is 0, `Statistics` returns a message
  instead of a table of zeros."
- **Why it's mine:** "It's a vote for what a cafe should push this week, tied
  to my cafe analytics project."
