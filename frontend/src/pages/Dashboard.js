import { Link } from "react-router-dom";
import "./../App.css";

function Dashboard() {
  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard</h2>

        <Link to="/payment">
          <button>Go to Payment</button>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;