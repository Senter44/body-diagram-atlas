// Runs in Edge: native PNG decode + canvas pixel comparison, no npm image packages.
async function pixelDiff(oldData, newData) {
  const decode = async data => createImageBitmap(await (await fetch('data:image/png;base64,' + data)).blob());
  const [before, after] = await Promise.all([decode(oldData), decode(newData)]);
  const width = Math.max(before.width, after.width), height = Math.max(before.height, after.height);
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const diff = canvas.getContext('2d');
  const left = document.createElement('canvas'), right = document.createElement('canvas');
  left.width = right.width = width; left.height = right.height = 256;
  const a = left.getContext('2d', { willReadFrequently: true }), b = right.getContext('2d', { willReadFrequently: true });
  let changedPixels = 0, significantPixels = 0, maxChannelDelta = 0;
  let minX = width, minY = height, maxX = -1, maxY = -1;
  const changedRows = [];
  for (let y = 0; y < height; y += 256) {
    const h = Math.min(256, height - y);
    a.clearRect(0, 0, width, 256); b.clearRect(0, 0, width, 256);
    a.drawImage(before, 0, -y); b.drawImage(after, 0, -y);
    const ad = a.getImageData(0, 0, width, h).data, bd = b.getImageData(0, 0, width, h).data;
    const output = a.createImageData(width, h);
    for (let row = 0; row < h; row++) {
      let changed = false;
      for (let x = 0; x < width; x++) {
        const i = (row * width + x) * 4;
        const delta = Math.max(Math.abs(ad[i] - bd[i]), Math.abs(ad[i + 1] - bd[i + 1]),
          Math.abs(ad[i + 2] - bd[i + 2]), Math.abs(ad[i + 3] - bd[i + 3]));
        maxChannelDelta = Math.max(maxChannelDelta, delta);
        if (delta) {
          changedPixels++; changed = true;
          if (delta > 8) significantPixels++;
          minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y + row); maxY = Math.max(maxY, y + row);
        }
        output.data[i] = delta ? 220 : bd[i]; output.data[i + 1] = delta ? 30 : bd[i + 1];
        output.data[i + 2] = delta ? 100 : bd[i + 2]; output.data[i + 3] = delta ? 255 : 65;
      }
      if (changed) changedRows.push(y + row);
    }
    diff.putImageData(output, 0, y);
  }
  // Review all differing vertical bands at readable size, including absent/extra content.
  const bands = [];
  for (const row of changedRows) {
    const last = bands.at(-1);
    if (last && row - last.end < 30 && row - last.start < 900) last.end = row;
    else bands.push({ start: row, end: row });
  }
  const sheet = document.createElement('canvas');
  const reviews = bands.map(({ start, end }) => {
    const y = Math.max(0, start - 15), h = Math.min(height - y, end - y + 16);
    const scale = Math.min(1, 650 / width);
    sheet.width = Math.ceil(width * scale) * 3; sheet.height = Math.ceil(h * scale);
    const ctx = sheet.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, sheet.width, sheet.height);
    [before, after, canvas].forEach((img, index) => {
      ctx.save(); ctx.beginPath(); ctx.rect(index * width * scale, 0, width * scale, h * scale); ctx.clip();
      const available = Math.min(h, img.height - y);
      if (available > 0) ctx.drawImage(img, 0, y, img.width, available, index * width * scale, 0, img.width * scale, available * scale);
      ctx.restore();
    });
    return { y, height: h, png: sheet.toDataURL('image/png').split(',')[1] };
  });
  const png = changedPixels ? canvas.toDataURL('image/png').split(',')[1] : null;
  before.close(); after.close();
  for (const item of [canvas, left, right, sheet]) { item.width = 0; item.height = 0; }
  return { width, height, changedPixels, significantPixels, maxChannelDelta,
    percentage: 100 * changedPixels / (width * height),
    bounds: changedPixels ? { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1 } : null,
    png, reviews };
}
