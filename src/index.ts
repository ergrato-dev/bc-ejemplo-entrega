import { readCatalog } from "./reader.js";
import { summarize, findLowStock } from "./processor.js";
import { writeReport } from "./writer.js";

function parseUmbral(argv: string[]): number {
  const idx = argv.indexOf("--umbral");
  if (idx === -1) return 5;
  const value = Number(argv[idx + 1]);
  return Number.isFinite(value) ? value : 5;
}

async function main(): Promise<void> {
  const umbral = parseUmbral(process.argv.slice(2));
  const books = await readCatalog("data/books.json");

  const summary = summarize(books);
  const lowStockAlerts = findLowStock(books, umbral);

  await writeReport({ summary, lowStockAlerts }, "output/report.json");

  console.log(`Total de libros: ${summary.total}`);
  console.log(`Disponibles: ${summary.available} · No disponibles: ${summary.unavailable}`);
  if (summary.lowestStockItem) {
    console.log(`Menor stock: "${summary.lowestStockItem.title}" (${summary.lowestStockItem.stock})`);
  }
  console.log(`Alertas de inventario bajo (umbral ${umbral}): ${lowStockAlerts.length}`);
  for (const book of lowStockAlerts) {
    console.log(`  - ${book.title} (stock: ${book.stock})`);
  }
}

main();
