# SRK Billing Application

A small React + Vite app that turns rows of the SRK rental Excel workbook into a
printable A4 invoice for SRK Retails and Equipments.

## How it works

1. Open the app and enter the start row (and optionally the end row) of the
   customer's entries, plus the worksheet number (defaults to 1).
2. Choose the `.xlsx` workbook and click **Generate invoice**.
3. Review the invoice and click **Print invoice** (or use the browser's print
   dialog). The toolbar is hidden on the printed page.

Rows marked `CLOSED` in the sheet are also listed in the "Returned Item Details"
table. Invoices that do not fit on one A4 sheet continue on the next page.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run lint     # ESLint
npm run build    # single-file production build in dist/index.html
```

The build uses `vite-plugin-singlefile`, so `dist/index.html` is a standalone
file that can be opened directly in a browser.
