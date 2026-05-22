const https = require('https');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const images = [
  { url: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=800&auto=format&fit=crop', name: 'clock1.jpg' },
  { url: 'https://images.unsplash.com/photo-1590432168565-df01b702ec9a?q=80&w=800&auto=format&fit=crop', name: 'clock2.jpg' },
  { url: 'https://images.unsplash.com/photo-1508688487771-6c2e36601b5f?q=80&w=800&auto=format&fit=crop', name: 'clock3.jpg' },
  { url: 'https://images.unsplash.com/photo-1500043818306-69d8fbce8276?q=80&w=800&auto=format&fit=crop', name: 'clock4.jpg' },
  { url: 'https://images.unsplash.com/photo-1495364141860-b0d03dea4557?q=80&w=1200&auto=format&fit=crop', name: 'hero.jpg' }
];

images.forEach(img => {
  https.get(img.url, (res) => {
    if (res.statusCode === 301 || res.statusCode === 302) {
      https.get(res.headers.location, (res2) => {
        res2.pipe(fs.createWriteStream(path.join(dir, img.name)));
      });
    } else {
      res.pipe(fs.createWriteStream(path.join(dir, img.name)));
    }
  }).on('error', (e) => {
    console.error(e);
  });
});
