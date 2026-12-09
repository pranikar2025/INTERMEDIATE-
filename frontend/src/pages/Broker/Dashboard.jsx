
import { useEffect, useState } from "react";

function Dashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch("https://intermediate-6ft8-4hxhkhzpl-pranika1.vercel.app//api/bookings/all")
      .then((res) => res.json())
      .then((data) => {
        setBookings(data.data);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <h2>Dashboard Booking Management</h2>
      <p>Welcome to LaneLedger Dashboard Booking Management Page.</p>
      <h3>Customer Bookings</h3>
      {bookings.map((booking) => (
        <div key={booking._id}>
          <p>Customer: {booking.customerName}</p>
          <p>Pickup: {booking.pickupLocation}</p>
          <p>Delivery: {booking.deliveryLocation}</p>
          <p>Goods: {booking.goodsType}</p>
          <p>Weight: {booking.weight} Tonnes</p>
          <p>Status: {booking.status}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
export default Dashboard;
