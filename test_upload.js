(async () => {
  try {
    // a very small red dot PNG data URL
    const dataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAAWgmWQ0AAAAASUVORK5CYII=';
    const res = await fetch('http://localhost:3000/upload', {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ image: dataUrl })
    });
    const json = await res.json();
    console.log('Upload response:', json);
  } catch (err) {
    console.error('Test upload failed', err);
    process.exit(1);
  }
})();
