import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Admindashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <aside className="relative flex flex-col bg-clip-border rounded-r-xl bg-gradient-to-b from-blue-500 via-indigo-700 to-purple-300 text-white h-screen w-full max-w-[20rem] p-4 shadow-2xl">
          <div className="mb-2 p-4 text-center border-b border-white/20">
            <h5 className="text-2xl font-bold tracking-wide">Admin Dashboard</h5>
            <p className="text-sm text-indigo-200">Population Growth System</p>
          </div>

          <nav className="flex flex-col gap-1 mt-4 p-2 text-base font-medium">
            <Link
              to="Addstates"
              className="flex items-center p-3 rounded-lg transition-all hover:bg-white/20 hover:scale-[1.03]"
            >
              🏙️ <span className="ml-3">Add States</span>
            </Link>

            <Link
              to="Addcity"
              className="flex items-center p-3 rounded-lg transition-all hover:bg-white/20 hover:scale-[1.03]"
            >
              🌆 <span className="ml-3">Add District/City</span>
            </Link>

            <Link
              to="Addarea"
              className="flex items-center p-3 rounded-lg transition-all hover:bg-white/20 hover:scale-[1.03]"
            >
              📍 <span className="ml-3">Add Area</span>
            </Link>

            <Link
              to="Addcensusdeptstaffs"
              className="flex items-center p-3 rounded-lg transition-all hover:bg-white/20 hover:scale-[1.03]"
            >
              👩‍💼 <span className="ml-3">Add Census Department Staffs</span>
            </Link>

            <Link
              to="Comparetwostates"
              className="flex items-center p-3 rounded-lg transition-all hover:bg-white/20 hover:scale-[1.03]"
            >
              👩‍💼 <span className="ml-3">Compare Two States Census</span>
            </Link>

            <Link
              to="Viewresult"
              className="flex items-center p-3 rounded-lg transition-all hover:bg-white/20 hover:scale-[1.03]"
            >
              📈 <span className="ml-3">View Result</span>
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center p-3 rounded-lg mt-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 transition-all duration-300 font-semibold"
            >
              🚪 <span className="ml-3">Log Out</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 min-h-[90vh]">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              Welcome, <span className="text-indigo-700">Admin</span>
            </h1>
            <p className="text-gray-600 mb-4">
              Use the sidebar to manage states, districts, staff, and census data.
            </p>
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
}
