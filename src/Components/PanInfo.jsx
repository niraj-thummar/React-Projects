import React from "react";

function PanInfo() {
  return (
    <div style={{ maxWidth: "700px", margin: "20px auto", paddingLeft: 40}}>
      <h3>PAN Card Information</h3>
      <form>
        <div>
          <input
            type="text"
            placeholder="PAN Card Number"
            style={{ width: "50%", margin: "10px 0", padding: "8px" }}
          />
        </div>

        <div>
          <input
            type="text"
            placeholder="Full Name"
            style={{ width: "50%", margin: "10px 0", padding: "8px" }}
          />
        </div>
        <br /><br />
        <div>
          <label>Upload PAN Card (Only JPEG file is allowed)</label>
          <input
            type="file"
            accept=".jpeg,.jpg"
            style={{ display: "block", margin: "10px 0" }}
          />
        </div><br /><br />

        <div>
          <input type="checkbox" />{" "}
          <span>
            I do hereby declare that PAN furnished/stated above is correct and
            belongs to me, registered as an account holder with{" "}
            <a href="https://www.flipkart.com">www.flipkart.com</a>. I further
            declare that I shall solely be held responsible for the
            consequences, in case of any false PAN declaration.
          </span>
        </div><br /><br />

        <button type='submit' className="btn btn-primary">
          UPLOAD
        </button>
      </form>

      <p style={{ marginTop: "15px" }}>
        <a href="#" style={{ color: "blue", fontWeight: "bold" }}>
          Read Terms & Conditions of PAN Card Information
        </a>
      </p>
    </div>
  );
}

export default PanInfo;
