import React from 'react';

function Info() {
  return (
    <div className="container p-4" style={{ maxWidth: "700px" }}>
      
      <h3 className="fw-bold mb-3">Personal Information</h3>
      <hr />

     
      <div className="card shadow-sm border-0" style={{width: 600}}>
        <div className="card-body">
          
          <div className="row mb-3">
            <div className="col-sm-4 fw-semibold">Name:</div>
            <div className="col-sm-8">Thummar Niraj Bhaveshbhai</div>
          </div>

          <div className="row mb-3">
            <div className="col-sm-4 fw-semibold">Age:</div>
            <div className="col-sm-8">19</div>
          </div>

          <div className="row mb-3">
            <div className="col-sm-4 fw-semibold">Gender:</div>
            <div className="col-sm-8">Male</div>
          </div>

          <div className="row mb-3">
            <div className="col-sm-4 fw-semibold">Email:</div>
            <div className="col-sm-8">abc@gmail.com</div>
          </div>

          <div className="row mb-3">
            <div className="col-sm-4 fw-semibold">Mobile:</div>
            <div className="col-sm-8">9988776655</div>
          </div>

          
          <div className="text-end">
            <button className="btn btn-primary btn-sm">Edit</button>
          </div>

        </div>
      </div>

      <div>
        <p>FAQs</p>
        <p>What happens when I update my email address (or mobile number)?</p>
        <p>Your login email id (or mobile number) changes, likewise. You'll receive all your account related communication on your updated email address (or mobile number).</p>
        <p>When will my Flipkart account be updated with the new email address (or mobile number)?</p>
        <p>It happens as soon as you confirm the verification code sent to your email (or mobile) and save the changes.</p>
        <p>What happens to my existing Flipkart account when I update my email address (or mobile number)?</p>
        <p>Updating your email address (or mobile number) doesn't invalidate your account. Your account remains fully functional. You'll continue seeing your Order history, saved information and personal details.</p>
        <p>Does my Seller account get affected when I update my email address?</p>
        <p>Flipkart has a 'single sign-on' policy. Any changes will reflect in your Seller account also.</p>
      </div>
    </div>

  );
}

export default Info;
