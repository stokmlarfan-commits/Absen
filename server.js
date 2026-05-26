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
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: 'No image provided' });
    const m = image.match(/^data:(image\/(\w+));base64,(.+)$/);
    if (!m) return res.status(400).json({ error: 'Invalid image data' });
    const ext = m[2];
    const data = Buffer.from(m[3], 'base64');
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2,8)}.${ext}`;
    const outPath = path.join(IMAGES_DIR, filename);
    fs.writeFileSync(outPath, data);
    const url = `${req.protocol}://${req.get('host')}/images/${filename}`;
    return res.json({ url });
  } catch (err) {
    console.error('Upload error', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.use('/images', express.static(IMAGES_DIR));

app.get('/', (req, res) => res.send('Simple image upload server'));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
