// A quantum computer, caught behaving the moment anyone looks.
import * as fs from "node:fs";

const line =
  "Aku sendiri heran kenapa qubitku selalu gentayangan di semua jawaban sekaligus lalu mendadak rapi jadi satu angka begitu diukur—jangan-jangan aku ketularan manusia tiap bos lewat di belakang kursi.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
