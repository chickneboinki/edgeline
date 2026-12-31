export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; margin: 0; padding: 2rem; background: #0a0a0a; color: #e5e5e5; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { margin: 0; opacity: 0.7; }
    </style>
  </head>
  <body>
    <h1>This page didn't load</h1>
    <p>Something went wrong on the server. Try refreshing.</p>
  </body>
</html>`;
}
