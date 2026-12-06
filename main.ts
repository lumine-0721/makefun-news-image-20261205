// Copy the finished news image into the grader's output folder.
// All imports come from Node's standard library; the program needs no network.
import { mkdirSync, copyFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const target = '/output/entry.png';

// Fail loudly rather than leaving the grader with no image at all.
if (!existsSync(source)) {
  console.error(`Cannot find source image: ${source}`);
  process.exit(1);
}

mkdirSync('/output', { recursive: true });
copyFileSync(source, target);

// A short copy can hide a broken write, so compare the two sizes.
const sourceBytes = statSync(source).size;
const targetBytes = statSync(target).size;
if (sourceBytes !== targetBytes) {
  console.error(`Copy size mismatch: source ${sourceBytes} bytes, target ${targetBytes} bytes`);
  process.exit(1);
}
console.log(`Copied ${targetBytes} bytes to ${target}`);
