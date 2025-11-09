import React from 'react'
import { Link } from 'react-router-dom'

function SignUp() {
  return (
    <>
        
        <div className="signup-container">
        <div className="signup-left">
          <h2>Looks like you're new here!</h2>
          <p>Sign up with your mobile number to get started</p>
        </div>
        <div className="signup-right">
          <form>
            <div className="mb-3">
              <input
                type="tel"
                className="form-control"
                placeholder="Enter Mobile number"
                required
              />
            </div>
            <button type="submit" className="btn btn-continue w-100 mb-3">
              CONTINUE
            </button>
            <a href="#" className="login-link">
              Existing User? Log in
            </a>
          </form>
          <p className="mt-3 text-muted text-center" style={{ fontSize: "12px" }}>
            By continuing, you agree to Flipkart's{" "}
            <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>.
          </p>
        </div>
      </div>
      <div class="d-flex justify-content-center">
          <Link to={'/'} className='btn btn-info mt-3'>Back to home</Link>
      </div>
      
    </>
  )
}

export default SignUp
