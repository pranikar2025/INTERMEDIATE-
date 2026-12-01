
import { useEffect, useState } from "react";

function Bookings() {
    const [bookingdata, setBookingdata] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5001/api/bookings/all"
                );

                const result = await response.json();

                if (result.success === true) {
                    setBookingdata(result.data);
                }
            } catch (error) {
                console.log("Error fetching bookings:", error);
            }
        };

        getdata();
    }, []);

    return (
        <div>
            <h1>Booking Management</h1>
            <h3>Customer Bookings</h3>

            <table border="1">
                <thead>
                    <tr>
                        <th>S.NO</th>
                        <th>Customer</th>
                        <th>Pickup</th>
                        <th>Delivery</th>
                        <th>Goods</th>
                        <th>Weight</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {bookingdata.map((booking, index) => (
                        <tr key={booking._id}>
                            <td>{index + 1}</td>
                            <td>{booking.customerName}</td>
                            <td>{booking.pickupLocation}</td>
                            <td>{booking.deliveryLocation}</td>
                            <td>{booking.goodsType}</td>
                            <td>{booking.weight}</td>
                            <td>{booking.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Bookings;
