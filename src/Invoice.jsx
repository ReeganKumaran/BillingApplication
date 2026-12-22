import { Link } from "react-router";
import SRKsign from "./assets/SRK_Sign.png";

const BLANK = "________________________";
const orBlank = (value) =>
  value === undefined || value === null || value === "" || value === "-"
    ? BLANK
    : value;
const toNumber = (value) => {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : 0;
};
const formatRs = (value) =>
  `${toNumber(value).toLocaleString("en-IN", { maximumFractionDigits: 2 })} Rs`;

const Invoice = ({ data = [] }) => {
  if (!data.length) {
    return (
      <main className="empty-state">
        <h1>No invoice loaded</h1>
        <p>Select rows from your Excel sheet to generate an invoice.</p>
        <Link to="/" className="btn-primary">
          Back to file selection
        </Link>
      </main>
    );
  }

  const first = data[0];
  const returnedItems = data.filter((item) => item.status === "CLOSED");

  const dateFormater = (data) => {
    if (!data || data === "-") return ""; // return empty string, not false or Date
    try {
      const date = new Date(data);
      if (isNaN(date)) return ""; // Check for invalid date
      return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "2-digit",
      });
    } catch (err) {
      console.error(err);
      return "";
    }
  };

  const total = data.reduce((sum, item) => sum + toNumber(item.amount), 0);
  const advance = data.reduce((sum, item) => sum + toNumber(item.advance), 0);
  const balance = total - advance;

  return (
    <main className="invoice-page">
      <nav className="invoice-toolbar" aria-label="Invoice actions">
        <Link to="/" className="btn-secondary">
          &larr; New invoice
        </Link>
        <button type="button" className="btn-primary" onClick={() => window.print()}>
          Print invoice
        </button>
      </nav>
      <div className="invoice-scroll">
        <div className="invoice-container">
          <header className="invoice-header">
            <div className="company-branding">
              <div className="grace-text">Grace of Lord Jesus</div>
              <div className="company-name">
                <span className="srk-letters">S R K</span>
                <div className="company-title">Retails and Equipments</div>
              </div>
            </div>

            <div className="company-details">
              <div className="address">
                85-B, Kadalaiyur Main Road, Kovilpatti, Pin Code 628501
              </div>
              <div className="contact">Contact: 9790650531, 807229 9061</div>
            </div>
          </header>

          {/* Invoice Details Section */}
          <div className="invoice-info">
            <div className="invoice-left">
              <div className="field">
                <span className="label">Bill No:</span>
                <span className="value">
                  {data.map((item) => item.billNo).join(", ")}
                </span>
              </div>
              <div className="field">
                <span className="label">Delivery Date:</span>
                <span className="value">{dateFormater(first.delivery)}</span>
              </div>
              <div className="field">
                <span className="label">Return Date:</span>
                <span className="value">{dateFormater(first.return)}</span>
              </div>
            </div>
            <div className="invoice-right">
              <div className="field">
                <span className="label">Name:</span>
                <span className="value">{first.name}</span>
              </div>
              <div className="field">
                <span className="label">Vehicle Number:</span>
                <span className="value">_________________</span>
              </div>
              <div className="field">
                <span className="label">Vehicle Ph No:</span>
                <span className="value">_________________</span>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <table className="items-table">
            <thead>
              <tr>
                <th scope="col" className="serial-no">S.No</th>
                <th scope="col">Delivered Item Details</th>
                <th scope="col" className="size">Size</th>
                <th scope="col" className="quantity">Qty</th>
                <th scope="col" className="rate">Rent/Day</th>
                <th scope="col" className="amount">Daily Rental Fee</th>
                <th scope="col" className="discount">Advance</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={item.billNo || index} className="item-row">
                  <td className="serial-no">{index + 1}</td>
                  <td className="item-description">{item.item}</td>
                  <td className="size">{item.size}</td>
                  <td className="quantity">{item.qty}</td>
                  <td className="rate">{formatRs(item.price)}</td>
                  <td className="amount">
                    {formatRs(toNumber(item.qty) * toNumber(item.price))}
                  </td>
                  <td className="discount">
                    {item.advance === "-" ? "-" : formatRs(item.advance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <table className="items-table">
            <thead>
              <tr>
                <th scope="col" className="serial-no">S.No</th>
                <th scope="col">Returned Item Details</th>
                <th scope="col" className="size">Size</th>
                <th scope="col" className="quantity">Qty</th>
                <th scope="col" className="rate">Days</th>
                <th scope="col" className="amount">Amount</th>
                <th scope="col" className="discount">Balance</th>
              </tr>
            </thead>
            <tbody>
              {returnedItems.length === 0 && (
                <tr className="item-row">
                  <td colSpan={7} className="empty-row">
                    No items returned yet
                  </td>
                </tr>
              )}
              {returnedItems.map((item, index) => (
                <tr key={item.billNo} className="item-row">
                  <td className="serial-no">{index + 1}</td>
                  <td className="item-description">{item.item}</td>
                  <td className="size">{item.size}</td>
                  <td className="quantity">{item.qty}</td>
                  <td className="rate">{item.days}</td>
                  <td className="amount">{formatRs(item.amount)}</td>
                  <td className="discount">{formatRs(balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Total Section */}
          <div className="total-section">
            <div className="total-label">Total: {formatRs(balance)}</div>
          </div>

          {/* Footer Signature Sections */}
          <div className="signature-section">
            <div className="signature-box">
              <div className="signature-title">Customer Address</div>
              <div className="signature-details">
                <div className="field">
                  <span className="label">Name:</span>
                  <span className="value">{first.name}</span>
                </div>
                <div className="field">
                  <span className="label">Phone No:</span>
                  <span className="value">
                    {orBlank(first.cusNumber)}
                  </span>
                </div>
                <div className="field">
                  <span className="label">Address:</span>
                  <span className="value">{BLANK}</span>
                </div>
                <div className="field">
                  <span className="label">Aadhar:</span>
                  <span className="value">
                    {orBlank(first.aadhar)}
                  </span>
                </div>
              </div>
            </div>

            <div className="signature-box">
              <div className="signature-title">Site Address</div>
              <div className="signature-details">
                <div className="field">
                  <span className="label">Name:</span>
                  <span className="value">
                    {orBlank(first.ownerName)}
                  </span>
                </div>
                <div className="field">
                  <span className="label">Phone No:</span>
                  <span className="value">
                    {orBlank(first.ownerPh)}
                  </span>
                </div>
                <div className="field">
                  <span className="label">Address:</span>
                  <span className="value">
                    {orBlank(first.siteAddress)}
                  </span>
                </div>
                <div className="field">
                  <span className="label">Landmark:</span>
                  <span className="value">
                    {orBlank(first.siteLandmark)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Notice */}
          <div className="footer-notice">
            <p>
              <strong>குறிப்பு:</strong>மேற்கண்ட சைட்டை தவிர வேறு சைட்டில் உபயோகிக்க
              மாட்டேன். பொருள் சேதமடைந்தால் அதற்குண்டான செலவுகளை ஏற்றுக்கெள்வது,
              பொருட்களை திருப்பி கொடுக்கும்போது சுத்தம் செய்து ஆயில் அடித்துதருவது
              சம்மதிக்கிறேன்.
            </p>
          </div>

          {/* Company Footer */}
          <div className="company-footer">
            <div className="footer-left">
              <span className="customer-sign">Customer Signature</span>
            </div>
            <div className="greet">
              <div>Thank you for your business Visit again</div>
            </div>
            <div className="footer-right">
              <img height={30} src={SRKsign} alt="SRK authorised signature" />
              <div>For</div>
              <div>
                <strong>SRK Retails and Equipments</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Invoice;
