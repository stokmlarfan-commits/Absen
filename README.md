# Absen Image Upload Server

This folder contains a minimal Node.js Express server to accept image uploads from the browser and serve them under `/images`.

Quick start:

1. Install dependencies

```bash
npm install
```

2. Start the server

```bash
npm start
```

3. By default the server listens on port 3000. The upload endpoint is `POST /upload` and expects a JSON body:

```json
{ "image": "data:image/jpeg;base64,..." }
```

The server responds with `{ "url": "http://host:3000/images/<filename>" }`.

Integration notes:
- Update `absen.html` constant `UPLOAD_URL` if your server runs on a different host or port.
- The server allows CORS and serves saved images from `/images`.
