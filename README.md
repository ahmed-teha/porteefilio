# Ahmed Portfolio

A clean, responsive portfolio built with plain HTML5, CSS3 and ES6 JavaScript.
There is no framework, package manager or build step.

## Files

- `index.html` - semantic page structure and metadata
- `css/styles.css` - CSS variables, layout and responsive styles
- `js/projects-data.js` - exported project data
- `js/main.js` - project-card rendering and current year

## Preview locally

Because the JavaScript uses ES modules, serve the folder over HTTP rather than
opening `index.html` directly:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

Update the personal details in `index.html`, replace the project entries and URLs
in `js/projects-data.js`, and adjust the CSS variables at the top of
`css/styles.css`.
