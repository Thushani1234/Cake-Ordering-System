import "./Register.css";

function Register() {
  return (
    <div className="register-page">

      

      {/* RIGHT PANEL */}
      <div className="register-right">
        <div className="register-card">

          <h2>Create Account</h2>
          <p className="register-sub">
            Please fill in the details below
          </p>

          <form>

            {/* USER DETAILS */}
            <div className="form-section">
              <h4>User Information</h4>

              <div className="input-row">
                <input type="text" placeholder="First Name" required />
                <input type="text" placeholder="Last Name" required />
              </div>

              <input type="email" placeholder="Email Address" required />
            </div>

            {/* ACCOUNT DETAILS */}
            <div className="form-section">
              <h4>Account Details</h4>

              <input type="password" placeholder="Password" required />
              <input type="password" placeholder="Confirm Password" required />
            </div>

            <button className="register-btn">Create Account</button>

            <p className="register-footer">
              Already have an account? <span>Login</span>
            </p>

          </form>
        </div>
      </div>

    </div>
  );
}

export default Register;
