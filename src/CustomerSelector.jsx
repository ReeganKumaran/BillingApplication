import { useState } from "react";
import "./style/card.css";
import ExcelJS from "exceljs";
import { useNavigate } from "react-router";

// ExcelJS returns rich text, hyperlinks and formulas as objects; flatten them
// to plain values so React can render them. Dates are kept as Date objects.
const cellValue = (value) => {
  if (value === null || value === undefined || value === "") return undefined;
  if (value instanceof Date) return value;
  if (typeof value === "object") {
    if ("result" in value) return cellValue(value.result);
    if (Array.isArray(value.richText))
      return value.richText.map((part) => part.text).join("");
    if ("text" in value) return cellValue(value.text);
    if ("error" in value) return undefined;
    return undefined;
  }
  return value;
};

const orDash = (value) => cellValue(value) ?? "-";

function CustomerSelector({ setData }) {
  const [form, setForm] = useState({ start: "", end: "", sheet: "1" });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError("");
  };

  const handleSubmission = async (e) => {
    e.preventDefault();
    setError("");

    const start = Number.parseInt(form.start, 10);
    const end = form.end.trim() ? Number.parseInt(form.end, 10) : start;
    const sheetNo = form.sheet.trim() ? Number.parseInt(form.sheet, 10) : 1;

    if (!Number.isInteger(start) || start < 1) {
      setError("Enter a valid starting row number (1 or more).");
      return;
    }
    if (!Number.isInteger(end) || end < 1) {
      setError("Enter a valid ending row number, or leave it empty.");
      return;
    }
    if (end < start) {
      setError("End row must be greater than or equal to start row.");
      return;
    }
    if (!Number.isInteger(sheetNo) || sheetNo < 1) {
      setError("Worksheet number must be 1 or more.");
      return;
    }
    if (!file) {
      setError("Choose an Excel (.xlsx) file to continue.");
      return;
    }

    setLoading(true);
    try {
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await file.arrayBuffer());

      // Sheet ids are not always sequential, so pick by position.
      const worksheet = workbook.worksheets[sheetNo - 1];
      if (!worksheet) {
        setError(
          `Worksheet ${sheetNo} not found. This file has ${workbook.worksheets.length} sheet(s).`
        );
        return;
      }

      const rows = [];
      const lastRow = Math.min(end, worksheet.rowCount);
      for (let i = start; i <= lastRow; i++) {
        const row = worksheet.getRow(i);
        if (!row.hasValues) continue;
        // slice(1) removes index 0, which ExcelJS always leaves undefined.
        const item = row.values.slice(1);
        // Unused rows still hold the pre-filled formulas, so check the
        // name, item and quantity cells to tell whether it is a real entry.
        if (![item[1], item[2], item[4]].some((v) => cellValue(v) !== undefined))
          continue;
        const status = cellValue(item[17]);
        const closed = status === "CLOSED";

        rows.push({
          cusNumber: orDash(item[0]),
          billNo: i,
          name: orDash(item[1]),
          item: orDash(item[2]),
          size: orDash(item[3]),
          qty: orDash(item[4]),
          price: orDash(item[5]),
          delivery: orDash(item[6]),
          return: orDash(item[7]),
          aadhar: orDash(item[8]),
          advance: orDash(item[9]),
          days: cellValue(closed ? item[13] : item[10]),
          amount: cellValue(closed ? item[14] : item[11]),
          status,
          ownerName: orDash(item[19]),
          ownerPh: orDash(item[20]),
          siteAddress: orDash(item[21]),
          siteLandmark: orDash(item[22]),
        });
      }

      if (rows.length === 0) {
        setError(`No data found in rows ${start} to ${end} of worksheet ${sheetNo}.`);
        return;
      }

      setData(rows);
      navigate("/invoice");
    } catch (err) {
      console.error(err);
      setError("Could not read this file. Make sure it is a valid .xlsx workbook.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="selector-page">
      <form className="card" onSubmit={handleSubmission} noValidate>
        <header className="card-header center">
          <h1 className="brand-name">S R K</h1>
          <p className="brand-tagline">Retails and Equipments · Billing</p>
        </header>

        <div className="card-body">
          <div className="field-row">
            <div className="form-group">
              <label htmlFor="rowStart">Start row</label>
              <input
                id="rowStart"
                className="form-control"
                type="number"
                inputMode="numeric"
                min="1"
                value={form.start}
                onChange={update("start")}
                placeholder="e.g. 2"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="rowEnd">
                End row <span className="hint">(optional)</span>
              </label>
              <input
                id="rowEnd"
                className="form-control"
                type="number"
                inputMode="numeric"
                min="1"
                value={form.end}
                onChange={update("end")}
                placeholder="e.g. 10"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="workSheet">Worksheet number</label>
            <input
              id="workSheet"
              className="form-control"
              type="number"
              inputMode="numeric"
              min="1"
              value={form.sheet}
              onChange={update("sheet")}
              placeholder="1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="xlsxFile">Excel file</label>
            <input
              id="xlsxFile"
              className="form-control"
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                setError("");
              }}
            />
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <footer className="card-footer center">
          <button type="submit" className="btn-green" disabled={loading}>
            {loading ? "Reading file…" : "Generate invoice"}
          </button>
        </footer>
      </form>
    </main>
  );
}

export default CustomerSelector;
