import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Payment = () => {

    const navigate = useNavigate();

    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");

    const handlePayment = () => {

        if (!cardNumber || !expiry || !cvv) {
            alert("Please fill payment details");
            return;
        }

        alert("Payment Successful 🎉");

        navigate("/my-bookings");
    };

    return (
        <div style={{ padding: "40px", textAlign: "center" }}>

            <h1>Payment Page</h1>

            <div style={{ marginTop: "20px" }}>
                <input
                    placeholder="Card Number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                />
            </div>

            <div style={{ marginTop: "20px" }}>
                <input
                    placeholder="Expiry (MM/YY)"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                />
            </div>

            <div style={{ marginTop: "20px" }}>
                <input
                    type="password"
                    placeholder="CVV"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                />
            </div>

            <button
                style={{ marginTop: "30px", padding: "10px 20px" }}
                onClick={handlePayment}
            >
                Pay Now
            </button>

        </div>
    );
};

export default Payment;