import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root=path.resolve('src-tauri/icons');
const svg=await fs.readFile(path.join(root,'cinemora.svg'));
await fs.mkdir(root,{recursive:true});
for(const size of [32,128,256]){
  const filename=size===256?'128x128@2x.png':size+'x'+size+'.png';
  await sharp(svg).resize(size,size).png().toFile(path.join(root,filename));
}
const png=await sharp(svg).resize(256,256).png().toBuffer();
const header=Buffer.alloc(22);
header.writeUInt16LE(0,0);
header.writeUInt16LE(1,2);
header.writeUInt16LE(1,4);
header[6]=0; header[7]=0; header[8]=0; header[9]=0;
header.writeUInt16LE(1,10);
header.writeUInt16LE(32,12);
header.writeUInt32LE(png.length,14);
header.writeUInt32LE(22,18);
await fs.writeFile(path.join(root,'icon.ico'),Buffer.concat([header,png]));
// Create real 24-bit BMP artwork for the NSIS welcome/header pages.
async function writeBmp(filename, width, height, svg) {
  const { data, info } = await sharp(svg).resize(width, height).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rowSize = Math.ceil((width * 3) / 4) * 4;
  const pixels = Buffer.alloc(rowSize * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const src = (y * width + x) * 3;
      const dst = (height - 1 - y) * rowSize + x * 3;
      pixels[dst] = data[src + 2]; pixels[dst + 1] = data[src + 1]; pixels[dst + 2] = data[src];
    }
  }
  const file = Buffer.alloc(54);
  file.write('BM', 0); file.writeUInt32LE(54 + pixels.length, 2); file.writeUInt32LE(54, 10);
  file.writeUInt32LE(40, 14); file.writeInt32LE(width, 18); file.writeInt32LE(height, 22);
  file.writeUInt16LE(1, 26); file.writeUInt16LE(24, 28); file.writeUInt32LE(pixels.length, 34);
  await fs.writeFile(path.join(root, filename), Buffer.concat([file, pixels]));
}
const headerSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="57"><defs><linearGradient id="g"><stop stop-color="#36d4e8"/><stop offset=".55" stop-color="#8b70ef"/><stop offset="1" stop-color="#ef5cae"/></linearGradient></defs><rect width="150" height="57" fill="#171824"/><rect x="12" y="9" width="39" height="39" rx="11" fill="url(#g)"/><text x="21" y="39" font-family="Arial" font-size="31" font-weight="bold" fill="#15151c">C</text><text x="61" y="27" font-family="Arial" font-size="13" font-weight="bold" letter-spacing="1.5" fill="#fff">CINEMORA</text><text x="62" y="40" font-family="Arial" font-size="8" letter-spacing="3" fill="#a9a9bb">STUDIO</text></svg>`);
const sideSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="164" height="314"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#25203b"/><stop offset="1" stop-color="#11131e"/></linearGradient><linearGradient id="a"><stop stop-color="#36d4e8"/><stop offset=".55" stop-color="#8b70ef"/><stop offset="1" stop-color="#ef5cae"/></linearGradient></defs><rect width="164" height="314" fill="url(#g)"/><circle cx="82" cy="112" r="52" fill="none" stroke="#a477ee" opacity=".35"/><circle cx="82" cy="112" r="38" fill="none" stroke="#36d4e8" opacity=".4"/><rect x="42" y="72" width="80" height="80" rx="24" fill="url(#a)"/><text x="61" y="132" font-family="Arial" font-size="66" font-weight="bold" fill="#171720">C</text><text x="82" y="205" text-anchor="middle" font-family="Arial" font-size="13" font-weight="bold" letter-spacing="1.5" fill="#fff">CINEMORA</text><text x="82" y="222" text-anchor="middle" font-family="Arial" font-size="9" letter-spacing="3" fill="#a9a9bb">STUDIO</text><text x="82" y="278" text-anchor="middle" font-family="Arial" font-size="8" letter-spacing="1" fill="#777b91">CREATE FRAME BY FRAME</text></svg>`);
await writeBmp('installer-header.bmp', 150, 57, headerSvg);
await writeBmp('installer-sidebar.bmp', 164, 314, sideSvg);
