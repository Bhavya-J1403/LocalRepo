import api from "../api/axios";

export default function Payment() {
  const pay = async () => {
    await api.post("/payment/pay");
    alert("Payment Successful");
  };

  return <button onClick={pay}>Pay Now</button>;
}
