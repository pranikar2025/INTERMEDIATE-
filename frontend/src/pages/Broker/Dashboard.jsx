
function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white p-5 shadow">
        <h1 className="text-2xl font-bold text-blue-700">
          LaneLedger
        </h1>
        <p className="text-gray-600">
          Broker Dashboard
        </p>
      </nav>
      <div className="p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Welcome to Broker Dashboard
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600">Total Trucks</h3>
          <p className="text-3xl font-bold text-blue-700 mt-2">
              25
          </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600">Available Trucks</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
              15
              </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600">Active Bookings</h3>
            <p className="text-3xl font-bold text-orange-500 mt-2">
              8
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;
