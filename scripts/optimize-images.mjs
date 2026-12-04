import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const root = path.resolve("public", "images");
const originalsRoot = path.resolve("assets-originals");

const assets = [
  "hero/velora-hero-01.png",

  "rooms/coastal-room-01.png",
  "rooms/horizon-suite-01.png",
  "rooms/serenity-villa-01.png",
  "rooms/bathroom-01.png",

  "dining/dining-01.png",
  "dining/gastronomy-01.png",
  "dining/breakfast-01.png",

  "experiences/wellness-01.png",
  "experiences/private-beach-01.png",
  "experiences/sunset-01.png",
  "experiences/boat-tour-01.png",

  "gallery/resort-exterior-01.png",
  "gallery/infinity-pool-01.png",
  "gallery/architecture-01.png",
  "gallery/aerial-01.png",
  "gallery/garden-01.png",
  "gallery/slow-living-01.png",
];

const formatSize = (bytes) =>
  `${(bytes / 1024 / 1024).toFixed(2)} MB`;

async function optimizeImages() {
  console.log("\n======================================");
  console.log("VELORA — IMAGE OPTIMIZATION SYSTEM");
  console.log("======================================\n");

  const missing = [];

  for (const asset of assets) {
    try {
      await fs.access(path.join(originalsRoot, asset));
    } catch {
      missing.push(asset);
    }
  }

  if (missing.length > 0) {
    console.error("Missing images:\n");

    missing.forEach((asset) => {
      console.error(`- ${asset}`);
    });

    console.error("\nOptimization cancelled.");
    process.exitCode = 1;
    return;
  }

  console.log(`Asset validation: ${assets.length}/18 FOUND\n`);

  let originalTotal = 0;
  let optimizedTotal = 0;
  let successful = 0;

  for (const asset of assets) {
    const input = path.join(originalsRoot, asset);
    const output = path.join(
    root,
    asset.replace(/\.png$/i, ".webp")
  );

    const isHero = asset.startsWith("hero/");
    const isAerial = asset.includes("aerial");

    const maxSize = isHero || isAerial ? 2400 : 1800;
    const quality = isHero || isAerial ? 92 : 88;

    const original = await fs.stat(input);

    await sharp(input)
      .rotate()
      .resize({
        width: maxSize,
        height: maxSize,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({
        quality,
        effort: 6,
      })
      .toFile(output);

    const optimized = await fs.stat(output);
    const metadata = await sharp(output).metadata();

    originalTotal += original.size;
    optimizedTotal += optimized.size;
    successful++;

    const reduction =
      (1 - optimized.size / original.size) * 100;

    console.log(`[${successful}/18] ${asset}`);
    console.log(
      `  Resolution: ${metadata.width} x ${metadata.height}`
    );
    console.log(
      `  Original:   ${formatSize(original.size)}`
    );
    console.log(
      `  Optimized:  ${formatSize(optimized.size)}`
    );
    console.log(
      `  Reduction:  ${reduction.toFixed(1)}%\n`
    );
  }

  const totalReduction =
    (1 - optimizedTotal / originalTotal) * 100;

  console.log("======================================");
  console.log("OPTIMIZATION COMPLETED");
  console.log("======================================");
  console.log(`Images optimized: ${successful}/18`);
  console.log(`Original size: ${formatSize(originalTotal)}`);
  console.log(`Optimized size: ${formatSize(optimizedTotal)}`);
  console.log(`Total reduction: ${totalReduction.toFixed(1)}%`);
  console.log("Original PNG images preserved.");
}

optimizeImages().catch((error) => {
  console.error("\nOptimization failed:", error.message);
  process.exitCode = 1;
});