import { copyFile, mkdir, readdir, readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import sharp from "sharp";

const imageDir = "public/images";
const fontDir = "public/fonts";
const sizes = [480, 768, 1280, 1920, 2560];

await Promise.all([mkdir(imageDir, { recursive: true }), mkdir(fontDir, { recursive: true })]);

for (const filename of (await readdir("images")).filter((file) => file.endsWith(".jpg"))) {
  const input = join("images", filename);
  const name = basename(filename, ".jpg");
  const { width } = await sharp(input).metadata();

  await Promise.all(
    sizes
      .filter((size) => size <= width)
      .map((size) =>
        sharp(input)
          .autoOrient()
          .resize({ width: size })
          .webp({ quality: size < 800 ? 79 : 85, effort: 5 })
          .toFile(join(imageDir, `${name}-${size}.webp`)),
      ),
  );
}

for (const [family, styles] of [
  ["cormorant-garamond", ["normal", "italic"]],
  ["instrument-sans", ["normal"]],
]) {
  const source = join("node_modules", "@fontsource-variable", family);
  for (const subset of ["latin", "latin-ext"]) {
    for (const style of styles) {
      const file = `${family}-${subset}-wght-${style}.woff2`;
      await copyFile(join(source, "files", file), join(fontDir, file));
    }
  }
  await copyFile(join(source, "LICENSE"), join(fontDir, `${family}-OFL.txt`));
}

const cover = await sharp("images/living-room.jpg").autoOrient().resize(815, 630).toBuffer();
const logo = await sharp(await readFile("public/logo.svg"))
  .resize(320)
  .png()
  .toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#f7f5f0" } })
  .composite([
    { input: cover, top: 0, left: 385 },
    { input: logo, top: 223, left: 28 },
  ])
  .jpeg({ quality: 88 })
  .toFile("public/og.jpg");
