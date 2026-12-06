// Quantum One-Liner Sprint — one line, 248 chars, written by the program itself.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Aku bingung kenapa fisikawan masih heboh melihatku menyebar seenaknya saat tak diawasi lalu mendadak rapi di satu titik begitu detektor menyala; padahal aku tak sedang pamer misteri alam, cuma meniru manusia setiap kali bos lewat di belakang kursi.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
