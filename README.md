# Catálogo con Reporte de Inventario — Biblioteca

Entrega de ejemplo para `bc-ejemplo`, semana 01
(ver especificación: [bc-ejemplo/bootcamp/week-01-fundamentos-nodejs/3-proyecto/README.md](https://github.com/ergrato-dev/bc-ejemplo/blob/main/bootcamp/week-01-fundamentos-nodejs/3-proyecto/README.md)).

## Dominio asignado

**Biblioteca** — recurso `Book` (`title`, `author`, `genre`, `stock`, `available`).

## Cómo correr

```bash
pnpm install
pnpm dev                  # resumen + alertas con umbral por defecto (5)
pnpm dev -- --umbral 3    # con umbral propio
pnpm build                # verifica TypeScript estricto
```

Genera `output/report.json` con el resumen del catálogo y las alertas de
inventario bajo.
