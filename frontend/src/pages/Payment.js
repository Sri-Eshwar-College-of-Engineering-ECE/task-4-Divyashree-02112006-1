import API from "../services/api";
import "../App.css";

function Payment() {

  const handlePayment = async () => {
    try {
      const res = await API.post(
        "/api/payment/pay",
        { amount: 500 },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      alert(res.data);
    } catch (err) {
      alert("Payment Failed ");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2> Secure Payment</h2>

        <p style={{ marginBottom: "20px", fontSize: "18px" }}>
          Amount: <strong>₹500</strong>
        </p>

        <button onClick={handlePayment}>
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default Payment;