import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 pt-5 pb-4">
      <div className="container">
        <div className="row">
          
          <div className="col-md-3 mb-4">
            <h6 className="text-uppercase text-secondary">About</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Contact Us</a></li>
              <li><a href="#" className="text-white text-decoration-none">About Us</a></li>
              <li><a href="#" className="text-white text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-white text-decoration-none">Flipkart Stories</a></li>
              <li><a href="#" className="text-white text-decoration-none">Press</a></li>
              <li><a href="#" className="text-white text-decoration-none">Corporate Information</a></li>
            </ul>
          </div>

          
          <div className="col-md-3 mb-4">
            <h6 className="text-uppercase text-secondary">Consumer Policy</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Cancellation & Returns</a></li>
              <li><a href="#" className="text-white text-decoration-none">Terms Of Use</a></li>
              <li><a href="#" className="text-white text-decoration-none">Security</a></li>
              <li><a href="#" className="text-white text-decoration-none">Privacy</a></li>
              <li><a href="#" className="text-white text-decoration-none">Sitemap</a></li>
              <li><a href="#" className="text-white text-decoration-none">Grievance Redressal</a></li>
              <li><a href="#" className="text-white text-decoration-none">EPR Compliance</a></li>
            </ul>
          </div>

          
          <div className="col-md-2 mb-4">
            <h6 className="text-uppercase text-secondary">Group Companies</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none fw-bold">Myntra</a></li>
              <li><a href="#" className="text-white text-decoration-none fw-bold">Cleartrip</a></li>
              <li><a href="#" className="text-white text-decoration-none fw-bold">Shopsy</a></li>
            </ul>
          </div>

          
          <div className="col-md-2 mb-4">
            <h6 className="text-uppercase text-secondary">Help</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none fw-bold">Payments</a></li>
              <li><a href="#" className="text-white text-decoration-none fw-bold">Shipping</a></li>
              <li><a href="#" className="text-white text-decoration-none fw-bold">Cancellation & Returns</a></li>
              <li><a href="#" className="text-white text-decoration-none fw-bold">FAQ</a></li>
            </ul>
          </div>

          
          <div className="col-md-4">
            <h6 className="text-secondary">Mail Us:</h6>
            <p className="mb-2 small">
              Flipkart Internet Private Limited,<br />
              Buildings Alyssa, Begonia & Clove Embassy Tech Village,<br />
              Outer Ring Road, Devarabeesanahalli Village,<br />
              Bengaluru, 560103, Karnataka, India
            </p>

            <h6 className="text-secondary">Registered Office Address:</h6>
            <p className="mb-2 small">
              Flipkart Internet Private Limited,<br />
              Buildings Alyssa, Begonia & Clove Embassy Tech Village,<br />
              Outer Ring Road, Devarabeesanahalli Village,<br />
              Bengaluru, 560103, Karnataka, India<br />
              CIN : U51109KA2012PTC066107<br />
              Telephone:{" "}
              <a href="#" className="text-primary">044-45614700</a> /{" "}
              <a href="#" className="text-primary">044-67415800</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
