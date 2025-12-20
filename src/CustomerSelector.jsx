import React, { useRef, useState } from "react";
import "./style/card.css";
import ExcelJS from "exceljs";
import { useNavigate } from "react-router";
function CustomerSelector({ setData }) {
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const rowStart = useRef(null);
  const rowEnd = useRef(null);
  const workSheet = useRef(null);
  const XlsxFile = useRef(null);
  const handleSubmission = async () => {
    const start = parseInt(rowStart.current.value || 0);
    let end = parseInt(rowEnd.current.value);
    end = end ? end : start;
    console.log(start, end);
    if (end < start) {
      setError("End row must be greater than or equal to start row.");
      return;
    }
    const file = XlsxFile.current.files[0];
    if (!file) return;
    const workbook = new ExcelJS.Workbook();
    const buffer = await file.arrayBuffer();
    await workbook.xlsx.load(buffer);

    const worksheet = workbook.getWorksheet(parseInt(workSheet.current.value));
    if (worksheet) {
      console.log("good", worksheet);
    } else {
      console.error("File didn't found ");
    }
    const rows = [];
    for (let i = start; i <= end; i++) {
      const row = worksheet.getRow(i);
      if (row.hasValues) {
        let item = row.values.slice(1);
        item = [...item, i];

        rows.push({
          cusNumber: item[0] || "-",
          billNo: i,
          name: item[1] || "-",
          item: item[2] || "-",
          size: item[3] || "-",
          qty: item[4] || "-",
          price: item[5] || "-",
          delivery: item[6] || "-",
          return: item[7] || "-",
          advance: item[9] || "-",
          aadhar: item[8] || "-",
          days:
            item[17]?.result === "CLOSED" ? item[13]?.result : item[10]?.result,
          amount:
            item[17]?.result === "CLOSED" ? item[14]?.result : item[11]?.result,
          status: item[17]?.result,
          ownerName: item[19] || "-",
          ownerPh: item[20] || "-",
          siteAddress: item[21] || "-",
          siteLandmark: item[22] || "-",
        }); // slice(1) removes index 0 (always undefined)
      }
    }
    console.log(rows);
    setData(rows);
    navigate("/invoice");
  };
  return (
    <>
      <div className="container-fluid mt-20">
        <div className="row center">
          <div className="col">
            <div className="card ">
              <div className="card-header center">
                <div className=" brand-name">S R K</div>
              </div>
              <div className="card-body">
                <input
                  ref={rowStart}
                  className="form-control "
                  type="text"
                  placeholder="Enter the starting row number (e.g., 2)"
                />
                <input
                  ref={rowEnd}
                  className="form-control mt-2"
                  type="text"
                  placeholder="Enter the ending row number (e.g., 10)"
                />
                <input
                  ref={workSheet}
                  className="form-control mt-2"
                  type="number"
                  placeholder="Select Work Sheet"
                />
                <input
                  ref={XlsxFile}
                  className="form-control mt-2"
                  type="file"
                  accept=".xlsx"
                />
              </div>
              {error && <p className="txt-red ms-2">{error}</p>}
              <div className="card-footer center">
                <button onClick={handleSubmission} className="btn-green">
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CustomerSelector;
