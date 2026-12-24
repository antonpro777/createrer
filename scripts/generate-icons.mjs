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
