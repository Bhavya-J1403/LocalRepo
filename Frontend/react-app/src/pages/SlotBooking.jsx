import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";

export default function SlotBooking() {
  const { stationId } = useParams();
  const nav = useNavigate();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [day, setDay] = useState("");

  const handleDate = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);

    const d = new Date(selectedDate);
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    setDay(days[d.getDay()]);
  };

  const book = async () => {
    console.log("inside book function");
    if (!date || !time) {
      return alert("Please select date and time");
    }
    const slotDateTime = new Date(`${date}T${time}:00`);
     console.log("stationId:", stationId);
console.log("slotTime:", `${date} ${time}`);
console.log("duration:", 1)

    try {
      
      const res = await api.post(`/booking/${stationId}`, {
        slotTime:time,
        duration: 60,
        date:date // assuming 1 hour duration
      });
      const booking = res.data.booking;
      // pass booking info to payment page
      nav(`/payment/${booking._id}`, {
        state: { bookingId: booking._id, date, time, day }
      });

  
    } catch (err) {
      console.error(err);
      alert("Booking failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Book Charging Slot
        </h2>

        {/* Date */}
        <label className="block mb-2 font-medium">Select Date</label>
        <input
          type="date"
          className="w-full border p-2 rounded mb-4"
          onChange={handleDate}
        />

        {/* Time */}
        <label className="block mb-2 font-medium">Select Time</label>
        <input
          type="time"
          className="w-full border p-2 rounded mb-4"
          onChange={e => setTime(e.target.value)}
        />

        {/* Day (Auto) */}
        {day && (
          <p className="mb-4 text-gray-600">
            📆 Day: <span className="font-semibold">{day}</span>
          </p>
        )}

        <button
          onClick={book}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Confirm & Proceed to Payment
        </button>
      </div>
    </div>
  );
}
