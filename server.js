const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '20mb' }));

const IMAGES_DIR = path.join(__dirname, 'images');
if (!fs.existsSync(IMAGES_DIR)) fs.mkdirSync(IMAGES_DIR);

app.post('/upload', (req, res) => {
  try {
    const { image, date, nama } = req.body;
    if (!image) return res.status(400).json({ error: 'No image provided' });
    const m = image.match(/^data:(image\/(\w+));base64,(.+)$/);
    if (!m) return res.status(400).json({ error: 'Invalid image data' });
    const ext = m[2];
    const data = Buffer.from(m[3], 'base64');
    const dateStr = date || new Date().toISOString().split('T')[0];
    const dateDir = path.join(IMAGES_DIR, dateStr);
    if (!fs.existsSync(dateDir)) fs.mkdirSync(dateDir, { recursive: true });
    const safeNama = (nama || 'unknown').replace(/[<>:"|?*]/g, '_').substring(0, 50);
    const filename = `${safeNama}.${ext}`;
    const outPath = path.join(dateDir, filename);
    let finalPath = outPath;
    if (fs.existsSync(outPath)) {
      const base = `${safeNama}-${Date.now()}`;
      finalPath = path.join(dateDir, `${base}.${ext}`);
    }
    fs.writeFileSync(finalPath, data);
    const url = `${req.protocol}://${req.get('host')}/images/${dateStr}/${path.basename(finalPath)}`;
    return res.json({ url });
  } catch (err) {
    console.error('Upload error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/attendance-images/:date', (req, res) => {
  try {
    const { date } = req.params;
    const dateDir = path.join(IMAGES_DIR, date);
    if (!fs.existsSync(dateDir)) return res.json({ images: [] });
    const files = fs.readdirSync(dateDir).filter(f => /\.(png|jpg|jpeg|gif)$/i.test(f));
    const images = files.map(f => ({
      filename: f,
      url: `/images/${date}/${f}`,
      path: `${date}/${f}`
    }));
    return res.json({ date, images });
  } catch (err) {
    console.error('List error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.use('/images', express.static(IMAGES_DIR));

app.get('/', (req, res) => res.send('Simple image upload server'));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
