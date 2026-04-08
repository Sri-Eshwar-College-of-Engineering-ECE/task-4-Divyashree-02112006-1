import "./../App.css";

function Login() {
  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>

        <input placeholder="Username" />
        <input type="password" placeholder="Password" />

        <button>Login</button>
      </div>
    </div>
  );
}
export default Login;