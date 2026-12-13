
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

// --- Sample data (replace with API calls later) ---
const stats = [
  { label: "Total Users", value: "1,245", change: "+12%", up: true },
  { label: "Revenue", value: "$8,430", change: "+5.4%", up: true },
  { label: "Active Sessions", value: "312", change: "-2.1%", up: false },
  { label: "Orders", value: "96", change: "+8.9%", up: true },
];

const weeklySales = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 52 },
  { day: "Thu", value: 78 },
  { day: "Fri", value: 95 },
  { day: "Sat", value: 60 },
  { day: "Sun", value: 30 },
];

const recentOrders = [
  { id: "#1042", customer: "Alice Johnson", amount: "$120", status: "Completed" },
  { id: "#1041", customer: "Bob Smith", amount: "$85", status: "Pending" },
  { id: "#1040", customer: "Carol White", amount: "$240", status: "Completed" },
  { id: "#1039", customer: "David Lee", amount: "$60", status: "Cancelled" },
];

const statusStyles = {
  Completed: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-700",
};

// --- Small building blocks ---
const StatCard = ({ label, value, change, up } : { label:string; value:string; change:string; up:boolean }) => (
  <div className="bg-white p-5 rounded-lg shadow">
    <p className="text-sm text-gray-500">{label}</p>
    <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
    <p className={`text-sm mt-1 ${up ? "text-green-600" : "text-red-600"}`}>
      {change} vs last week
    </p>
  </div>
);

const SalesChart = () => {
  const max = Math.max(...weeklySales.map((d) => d.value));

  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Weekly Sales</h2>
      <div className="flex items-end justify-between h-40 gap-2">
        {weeklySales.map(({ day, value }) => (
          <div key={day} className="flex flex-col items-center flex-1 h-full justify-end">
            <div
              className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
              style={{ height: `${(value / max) * 100}%` }}
              title={`${day}: ${value}`}
            />
            <span className="text-xs text-gray-500 mt-1">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const OrdersTable = () => (
  <div className="bg-white p-5 rounded-lg shadow">
    <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Orders</h2>
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="text-gray-500 border-b">
          <th className="py-2">Order</th>
          <th className="py-2">Customer</th>
          <th className="py-2">Amount</th>
          <th className="py-2">Status</th>
        </tr>
      </thead>
      <tbody>
        {recentOrders.map((order) => (
          <tr key={order.id} className="border-b last:border-0">
            <td className="py-2 text-gray-800">{order.id}</td>
            <td className="py-2 text-gray-800">{order.customer}</td>
            <td className="py-2 text-gray-800">{order.amount}</td>
            <td className="py-2">
              {/* <span className={`px-2 py-0.5 rounded-full text-xs ${statusStyles[order.status]}`}>
                {order.status}
              </span> */}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// --- Main Dashboard ---
function Dashboard() {
    const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top bar */}
      <header className="bg-white shadow px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
        <div className="flex items-center gap-4">
          <button 
                className="p-2 rounded-sm text-gray-200 bg-gray-500 ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                onClick={()=>navigate("/auth/login")}
                >
            Logout
          </button>
          <button 
                className="p-2 rounded-sm text-gray-200 bg-gray-500 ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                onClick={()=>navigate("/")}
                >
            / Dashboard
          </button>
          <button 
                className="p-2 rounded-sm text-gray-200 bg-gray-500 ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                onClick={()=>navigate("/dashboard")}
                >
            /dashboard Dashboard
          </button>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* Chart + table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SalesChart />
          <OrdersTable />
        </div>
      </main>
      <Outlet />
    </div>
  );
}

export default Dashboard;