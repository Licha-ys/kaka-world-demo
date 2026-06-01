import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { deflateSync } from "node:zlib";

const outputDir = join(process.cwd(), "public", "assets", "generated");

const foods = [
  { file: "pixel-water.png", color: [110, 203, 232], accent: [255, 255, 255] },
  { file: "pixel-apple.png", color: [231, 76, 60], accent: [101, 177, 82] },
  { file: "pixel-bread.png", color: [214, 152, 75], accent: [255, 218, 143] },
  { file: "pixel-coffee.png", color: [116, 76, 47], accent: [255, 247, 232] },
  { file: "pixel-milk-tea.png", color: [205, 145, 94], accent: [79, 55, 45] },
  { file: "pixel-burger.png", color: [229, 164, 65], accent: [108, 176, 76] },
  { file: "pixel-chips.png", color: [255, 203, 82], accent: [242, 124, 107] },
  { file: "pixel-salad.png", color: [104, 190, 94], accent: [255, 207, 90] },
  { file: "pixel-egg.png", color: [255, 247, 232], accent: [255, 178, 63] },
  { file: "placeholder-food.png", color: [241, 239, 234], accent: [112, 184, 93] },
];

function crc32(buffer) {
  let crc = -1;
  for (const byte of buffer) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ -1) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function setPixel(data, width, x, y, rgba) {
  if (x < 0 || y < 0 || x >= width || y >= width) return;
  const offset = y * width * 4 + x * 4;
  data[offset] = rgba[0];
  data[offset + 1] = rgba[1];
  data[offset + 2] = rgba[2];
  data[offset + 3] = rgba[3] ?? 255;
}

function rect(data, width, x, y, w, h, rgba) {
  for (let yy = y; yy < y + h; yy += 1) {
    for (let xx = x; xx < x + w; xx += 1) {
      setPixel(data, width, xx, yy, rgba);
    }
  }
}

function drawIcon(food) {
  const width = 128;
  const data = Buffer.alloc(width * width * 4);
  for (let y = 0; y < width; y += 1) {
    for (let x = 0; x < width; x += 1) setPixel(data, width, x, y, [0, 0, 0, 0]);
  }

  const shadow = [58, 44, 36, 34];
  const base = [...food.color, 255];
  const accent = [...food.accent, 255];
  const outline = [58, 44, 36, 255];

  rect(data, width, 34, 94, 60, 10, shadow);
  rect(data, width, 38, 34, 52, 60, outline);
  rect(data, width, 42, 30, 44, 64, base);
  rect(data, width, 50, 38, 18, 10, [255, 255, 255, 120]);
  rect(data, width, 54, 88, 20, 8, [0, 0, 0, 36]);
  rect(data, width, 36, 54, 56, 14, accent);
  rect(data, width, 46, 70, 10, 10, outline);
  rect(data, width, 72, 70, 10, 10, outline);

  const raw = Buffer.alloc((width * 4 + 1) * width);
  for (let y = 0; y < width; y += 1) {
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0;
    data.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }

  const header = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(width, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    header,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

mkdirSync(outputDir, { recursive: true });
for (const food of foods) {
  writeFileSync(join(outputDir, food.file), drawIcon(food));
}

console.log(`Generated ${foods.length} placeholder PNG assets in ${outputDir}`);
