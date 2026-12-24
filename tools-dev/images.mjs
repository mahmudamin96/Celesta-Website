// One-off: downloads Celesta's own images, trims the purple ornaments baked into some, writes web sizes + a manifest.
import sharp from 'sharp'; import { writeFile } from 'node:fs/promises';
const base = 'https://celestaadvisory.com/wp-content/uploads/';
// name: [path, max width, crop {top,bottom} as fractions]
const A = {
  'logo-color': ['2025/02/Celesta-Logo.webp', 480], 'logo-white': ['2025/02/Celesta-Final-Logo-White-e1776899649796.png', 480],
  radin: ['2026/04/Radin-Ahmed.png', 1000], tanvir: ['2026/04/Tanvir-Mahmud.webp', 1000], aysha: ['2026/04/Aysha-Sobhan.png', 1000], rabiul: ['2026/04/Rabiul-Islam.webp', 1000], anika: ['2026/04/Anika-Tasnim.webp', 1000],
  team: ['2025/06/Advisory-All-page-cover-photos-2.png', 1600], startup: ['2025/06/1.png', 1200], sme: ['2025/06/6.png', 1200], enterprise: ['2025/06/5.png', 1200], government: ['2025/06/3.png', 1200],
  meeting: ['2026/03/Dont-Risk-Raising-Unprepared.webp', 2048, .04, .8], office: ['2025/06/4.png', 1200], audience: ['2025/06/Financial-Model.jpg', 1600, .35, .95], table: ['2025/02/Investment-Pitch-Checklist-Ontik-Advisory-1.jpg', 1600, .01, .73],
  celebrate: ['2025/02/Fitmate-testimonial.png', 900, 0, .72], tipsoi: ['2025/07/3.jpg', 900], fitmate: ['2025/07/2.jpg', 900], lazychat: ['2025/07/1.jpg', 900],
  l1: ['2025/07/1.png', 320], l2: ['2025/07/2.png', 320], l3: ['2025/07/3.png', 320], l4: ['2025/07/4.png', 320], l5: ['2025/07/5.png', 320], l6: ['2025/07/6.png', 320],
  'l-lazychat': ['2026/04/LC-logo-scaled.png', 320], 'l-ontik': ['2026/05/Ontik-Technology-Logo-Resized-e1777886626119.png', 320], 'l-friendpay': ['2026/05/FriendPAY-logo.webp', 320],
  pitch: ['2025/02/Pitch-deck-blog.jpg', 1600, .01, .73],
};
const man = {}; const errs = [];
await Promise.all(Object.entries(A).map(async ([k, [p, w, t = 0, b = 1]]) => {
  try {
    const r = await fetch(base + p); if (!r.ok) throw r.status;
    let s = sharp(Buffer.from(await r.arrayBuffer())); const m = await s.metadata();
    if (t || b < 1) s = sharp(await s.extract({ left: 0, top: Math.round(m.height * t), width: m.width, height: Math.round(m.height * (b - t)) }).toBuffer());
    // Portrait cut-outs stop at different heights. One shared 4:5 crop ends above every cut, so nobody floats in the frame.
    if (['radin', 'tanvir', 'aysha', 'rabiul', 'anika'].includes(k)) { const h = Math.round(m.height * .853), cw = Math.round(h * .8); s = sharp(await s.extract({ left: Math.round((m.width - cw) / 2), top: 0, width: cw, height: h }).toBuffer()); }
    if (/^l(\d|-)|^logo/.test(k)) s = sharp(await s.trim().toBuffer());
    const o = await s.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/img/${k}.webp`);
    man[k] = { w: o.width, h: o.height };
    if (o.width > 900) { await s.clone().resize({ width: 760 }).webp({ quality: 76 }).toFile(`public/img/${k}-sm.webp`); man[k].sm = 1; }
  } catch (e) { errs.push(k + ' ' + e); }
}));
await writeFile('src/data/images.json', JSON.stringify(man, null, 1)); console.log(errs, man);
