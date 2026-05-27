# Absen Image Upload Server

This folder contains a minimal Node.js Express server to accept image uploads from the browser and serve them under `/images`, organized by date and student name.

## Quick start

1. Install dependencies

```bash
npm install
```

or if you have PowerShell execution policy issues:

```powershell
npm.cmd install
```

2. Start the server

```bash
npm start
```

or

```powershell
npm.cmd start
```

3. Server listens on port 3000 by default. 

4. In another terminal, start the frontend server:

```bash
python -m http.server 8000
```

5. Open browser: `http://localhost:8000/absen.html`

## Public Access (from other devices on network)

To access the app from other computers:

1. Find your machine's IP address:
   - Windows: `ipconfig` → look for "IPv4 Address" (e.g., `192.168.1.100`)
   - Mac/Linux: `ifconfig` or `ip addr`

2. On other machines, use:
   - Frontend: `http://<YOUR_IP>:8000/absen.html`
   - Upload server: `http://<YOUR_IP>:3000`
   - Example: `http://192.168.1.100:8000/absen.html`

## API Reference

### POST /upload

Upload an attendance photo with student name and date.

**Request:**
```json
{ 
  "image": "data:image/jpeg;base64,..." ,
  "date": "2026-05-26",
  "nama": "John Doe"
}
```

**Response:**
```json
{ "url": "http://host:3000/images/2026-05-26/John Doe.jpg" }
```

### GET /api/attendance-images/:date

List all attendance photos for a specific date.

**Request:** `GET /api/attendance-images/2026-05-26`

**Response:**
```json
{
  "date": "2026-05-26",
  "images": [
    { "filename": "John Doe.jpg", "url": "/images/2026-05-26/John Doe.jpg", "path": "2026-05-26/John Doe.jpg" }
  ]
}
```

## File Organization

Photos are stored in `/images/YYYY-MM-DD/` folders:

```
images/
  2026-05-26/
    John Doe.jpg
    Jane Smith.jpg
  2026-05-27/
    John Doe.jpg
```

Each day gets its own folder, and photos are named after the student.

## Frontend Features

- **Student Registration**: Capture 3 face samples and register (thumbnail auto-uploaded)
- **Attendance Check-in**: Recognize face during designated times (06:00-06:45)
- **Attendance Report**: View, search, filter, sort attendance by date
- **Photo Gallery**: Browse and download all attendance photos per day
- **Export**: Download attendance records as CSV
- **Data Management**: Reset daily attendance, delete all data

