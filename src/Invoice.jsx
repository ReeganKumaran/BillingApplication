import React from "react";
import SRKsign from "./../public/SRK_Sign.png";
const Invoice = ({ data }) => {
  console.log(data);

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

  const total = data.reduce(
    (sum, item) => sum + (parseFloat(item.amount) || 0),
    0
  );
  const advance = data.reduce(
    (sum, item) => sum + (parseFloat(item.advance) || 0),
    0
  );

  return (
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
            <span className="value">{dateFormater(data[0].delivery)}</span>
          </div>
          <div className="field">
            <span className="label">Return Date:</span>
            <span className="value">{dateFormater(data[0].return)}</span>
          </div>
        </div>
        <div className="invoice-right">
          <div className="field">
            <span className="label">Name:</span>
            <span className="value">{data[0]?.name}</span>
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
            <th className="serial-no">S.No</th>
            <th className="">Delivered Item Details</th>
            <th className="size">Size</th>
            <th className="quantity">Qty</th>
            <th className="rate">Rant/Day</th>
            <th className="amount">Daily Rental Fee</th>
            <th className="discount">Advance</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={item.billNo || index} className="item-row">
              <td className="serial-no">{index + 1}</td>
              <td className="item-description">{item.item}</td>
              <td className="size">{item.size}</td>
              <td className="quantity">{item.qty}</td>
              <td className="rate">{item.price} Rs </td>
              <td className="amount">{item.qty * item.price} Rs</td>
              <td className="discount">
                {item.advance === "-" ? "-" : item.advance + "   Rs"}
              </td>
            </tr>
          ))}
        </tbody>

        <div className="space"></div>
        {
          <thead>
            <tr>
              <th className="serial-no">S.No</th>
              <th className="">Returned Item Details</th>
              <th className="size">Size</th>
              <th className="quantity">Qty</th>
              <th className="rate">Days</th>
              <th className="amount">Amount</th>
              <th className="discount">Balance</th>
            </tr>
          </thead>
        }
        {data
          .filter((item) => item.status === "CLOSED")
          .map((item, index) => (
            <tr key={item.billNo} className="item-row">
              <td className="serial-no">{index + 1}</td>
              <td className="item-description">{item.item}</td>
              <td className="size">{item.size}</td>
              <td className="quantity">{item.qty}</td>
              <td className="rate">{item.days}</td>
              <td className="amount">{item.amount} Rs</td>
              <td className="discount">{total - advance} Rs</td>
            </tr>
          ))}

        {/* {data.filter((item) => {
          console.log(item.status)
          if(item.status == "CLOSED")return (
            
          );
        })} */}
      </table>

      {/* Total Section */}
      <div className="total-section">
        <div className="total-label">Total: {total - advance} Rs</div>
      </div>

      {/* Footer Signature Sections */}
      <div className="signature-section">
        <div className="signature-box">
          <div className="signature-title">Customer Address</div>
          <div className="signature-details">
            <div className="field">
              <span className="label">Name:</span>
              <span className="value">{data[0]?.name}</span>
            </div>
            <div className="field">
              <span className="label">Phone No:</span>
              <span className="value">
                {data[0].cusNumber != "-"
                  ? data[0].cusNumber
                  : "________________________"}
              </span>
            </div>
            <div className="field">
              <span className="label">Address:</span>
              <span className="value">________________________</span>
            </div>
            <div className="field">
              <span className="label">Aadhar:</span>
              <span className="value">
                {data[0].aadhar != "-"
                  ? data[0].aadhar
                  : "________________________"}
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
                {data[0].ownerName === "-"
                  ? "________________________"
                  : data[0].ownerName}
              </span>
            </div>
            <div className="field">
              <span className="label">Phone No:</span>
              <span className="value">
                {data[0].ownerPh === "-"
                  ? "________________________"
                  : data[0].ownerPh}
              </span>
            </div>
            <div className="field">
              <span className="label">Address:</span>
              <span className="value">
                {data[0].siteAddress === "-"
                  ? "________________________"
                  : data[0].siteAddress}
              </span>
            </div>
            <div className="field">
              <span className="label">Landmark:</span>
              <span className="value">
                {data[0].siteLandmark === "-"
                  ? "________________________"
                  : data[0].siteLandmark}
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
          <img height={"30px"} src={SRKsign} alt="sign" />
          <div>For</div>
          <div>
            <strong>SRK Retails and Equipments</strong>
          </div>
          {/* <div className="signature-line"></div> */}
        </div>
      </div>
    </div>
  );
};

export default Invoice;
