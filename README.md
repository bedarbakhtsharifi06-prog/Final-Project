This is a minimal static frontend for the Personal Blog API.

How to use:

- Ensure the API server is running on `http://localhost:5000`.
- Open `client/index.html` in your browser (double-click or use a static server).

If you prefer to serve the folder with a simple static server, run:

```bash
# from project root
npx serve client
# or
npx http-server client
```

Notes:
- The frontend stores the JWT in `localStorage` and uses it to authenticate requests.
- If the API runs on a different host or port, update `API_BASE` in `client/app.js`.
