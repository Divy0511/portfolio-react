# Divy Parikh — Portfolio

React conversion of the portfolio design.

## Setup

```bash
npm install
npm start
```

## Deploy to Vercel

```bash
npm run build
# Then drag the /build folder into vercel.com, or:
npx vercel --prod
```

## File Structure

```
src/
  App.js              — page state, navigation, keyboard/scroll/touch
  App.css             — nav, dots, page transitions
  index.js / index.css
  hooks/
    useWireframe.js   — animated canvas backgrounds (network, bars, nodes, radar, lines)
  components/
    Navbar.jsx/.css
    Home.jsx/.css
    About.jsx/.css
    Projects.jsx/.css
    Skills.jsx/.css   — NO proficiency bars, canvas icons only
    Contact.jsx/.css
```

## Adding your resume

Drop `resume.pdf` into the `/public` folder.
