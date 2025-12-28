import "./Login.css";

function Login() {
  return (
    <div className="auth-page">
  <div className="auth-container">
    <div className="auth-box">
      <h2>Login</h2> {/* or Register */}
      <p className="auth-subtitle">Welcome back, please login</p>

      <form>
        <div className="input-group">
          <input type="email" required />
          <label>Email Address</label>
        </div>

        <div className="input-group">
          <input type="password" required />
          <label>Password</label>
        </div>

        <button className="auth-btn">Login</button>
      </form>

      <p className="auth-footer">
        Don’t have an account? <span>Register</span>
      </p>
    </div>
  </div>
</div>

  );
}

export default Login;
