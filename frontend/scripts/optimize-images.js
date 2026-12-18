// Converte fotos (jpg/png) de src/assets/images/originais/<categoria>/ para
// .webp otimizado em src/assets/images/<categoria>/ (largura máx. 1200px).
// Uso: npm run optimize-images
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(root, "../src/assets/images/originais");
const OUT = path.resolve(root, "../src/assets/images");

const slugify = (name) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const run = async () => {
  let folders;
  try {
    folders = await readdir(SRC, { withFileTypes: true });
  } catch {
    console.log(`Crie a pasta ${SRC}/<categoria>/ com as fotos originais.`);
    return;
  }
  for (const folder of folders.filter((entry) => entry.isDirectory())) {
    const outDir = path.join(OUT, folder.name);
    await mkdir(outDir, { recursive: true });
    const files = (await readdir(path.join(SRC, folder.name))).filter((file) => /\.(jpe?g|png)$/i.test(file));
    for (const file of files) {
      const target = path.join(outDir, `${slugify(path.parse(file).name)}.webp`);
      await sharp(path.join(SRC, folder.name, file))
        .rotate()
        .resize({ width: 1200, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(target);
      console.log(`✓ ${folder.name}/${file} -> ${path.relative(OUT, target)}`);
    }
  }
};

run();
