// Capa da proposta de locação no PDF baixado: o PDFShift gera a carta com margens e rodapé numerado,
// então a capa (página inteira, sem rodapé) é montada à parte e colocada na frente.
import { PDFDocument, StandardFonts, rgb } from "npm:pdf-lib@1.17.1";

const A4: [number, number] = [595.28, 841.89];

/** A fonte padrão do PDF só conhece Latin-1: o que ficar fora disso vira "?". */
const latin1 = (s: string) => s.replace(/[^\x20-\x7E\xA0-\xFF]/g, "?");

export async function addCoverPage(letter: Uint8Array, coverJpg: Uint8Array, lines: string[]): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage(A4);
  const [width, height] = A4;

  const image = await doc.embedJpg(coverJpg);
  const scale = Math.max(width / image.width, height / image.height); // preenche a página inteira
  const w = image.width * scale;
  const h = image.height * scale;
  page.drawImage(image, { x: (width - w) / 2, y: (height - h) / 2, width: w, height: h });

  const font = await doc.embedFont(StandardFonts.Helvetica);
  const size = 9;
  lines.filter(Boolean).forEach((text, i) => {
    const t = latin1(text);
    page.drawText(t, {
      x: width - 30 - font.widthOfTextAtSize(t, size),
      y: height - 36 - i * 15,
      size,
      font,
      color: rgb(0.07, 0.07, 0.07),
    });
  });

  const source = await PDFDocument.load(letter);
  const pages = await doc.copyPages(source, source.getPageIndices());
  pages.forEach((p) => doc.addPage(p));
  return await doc.save();
}
