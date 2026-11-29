
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white p-5 shadow">
      <h1 className="text-2xl font-bold text-blue-700">
        LaneLedger
      </h1>
      <p className="text-gray-600">
          Truck Broker Management System
      </p>
      </nav>
      <div className="text-center mt-16 px-4">
      <h2 className="text-3xl font-bold text-gray-800">
          Welcome to LaneLedger
      </h2>
      <p className="text-gray-600 mt-3">
          Select your role to continue
      </p>
      <div className="flex flex-wrap justify-center gap-6 mt-10">
      <div className="bg-white p-6 rounded-lg shadow w-64">
      <h3 className="text-xl font-semibold mb-4">
              Broker
      </h3>
      <p className="text-gray-600 mb-5">
              Manage trucks, bookings and payments.
      </p>
      <button
         onClick={() => navigate("/broker-login")}
              className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700" >
              Broker Login
            </button>
       </div>
       <div className="bg-white p-6 rounded-lg shadow w-64">
       <h3 className="text-xl font-semibold mb-4">
              Customer
        </h3>
        <p className="text-gray-600 mb-5">
              Request trucks and track bookings.
        </p>
         <button
              onClick={() => navigate("/customer-login")}
              className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700" >
              Customer Login
         </button>
        </div>
          <div className="bg-white p-6 rounded-lg shadow w-64">
            <h3 className="text-xl font-semibold mb-4">
              Truck Owner
            </h3>
            <p className="text-gray-600 mb-5">
              Manage trucks and assigned loads.
            </p>
            <button
              onClick={() => navigate("/truckowner-login")}
              className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700" >
              Truck Owner Login
            </button>
        </div></div>
      </div>
    </div>
  );
}

export default Home;
