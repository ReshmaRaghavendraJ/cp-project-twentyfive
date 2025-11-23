import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addarea()
 {
  const [area, setArea] = useState("");
  const [arealist, setArealist] = useState([]);
  const [selectedstate, setSelectedstate] = useState("");
  const [selectedcity, setSelectedcity] = useState("");
  const [statelist, setStatelist] = useState([]);
  const [citylist, setCitylist] = useState([]);

  useEffect(() => {
    displayallstates();
    displayallareas();
  }, []);

  useEffect(() => {
    if (selectedstate) {
      getcity();
    }
  }, [selectedstate]);

  function addareas(e) {
    debugger
    e.preventDefault();
    const obj = { selectedcity, area };
    axios
      .post(`http://localhost:8080/addareas/${selectedcity}`, obj)
      .then((res) => {
        toast.success(res.data);
        displayallareas();
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error adding area");
      });
  }

  function clearAll() {
    setArea("");
    setSelectedcity("");
    setSelectedstate("");
  }

  function displayallstates() {
    axios
      .get("http://localhost:8080/displayallstates")
      .then((res) => setStatelist(res.data))
      .catch((err) => toast.error(err.response?.data));
  }

  function getcity() {
    axios
      .get(`http://localhost:8080/getcity/${selectedstate}`)
      .then((res) => setCitylist(res.data))
      .catch((err) => toast.error(err.response?.data));
  }

  function displayallareas() {
    axios
      .get("http://localhost:8080/displayallareas")
      .then((res) => setArealist(res.data))
      .catch((err) => toast.error(err.response?.data));
  }

  return (
    <div className="my-10 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Form Section */}
          <div className="flex-1 bg-white dark:bg-gray-800 shadow-md p-6 rounded-lg border border-blue-500">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Add Area
            </h1>
            <form >
              {/* State Dropdown */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">
                  Select State
                </label>
                <select
                  value={selectedstate}
                  onChange={(e) => setSelectedstate(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Choose State --</option>
                  {statelist.map((item, index) => (
                    <option key={index} value={item.stateid}>
                      {item.stateid} - {item.state}
                    </option>
                  ))}
                </select>
              </div>

              {/* City Dropdown */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">
                  Select City
                </label>
                <select
                  value={selectedcity}
                  onChange={(e) => setSelectedcity(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Choose City --</option>
                  {citylist.map((item, index) => (
                    <option key={index} value={item.cityid}>
                      {item.cityid} - {item.city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Area Name */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">
                  Enter Area Name
                </label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition"
                onClick={addareas}
              >
                Add +
              </button>
            </form>
          </div>

          {/* Right Table Section */}
          <div className="flex-1 bg-white dark:bg-gray-800 shadow-md p-6 rounded-lg border border-gray-300">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Area List
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left text-gray-700 dark:text-gray-200">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-4 py-2">Area ID</th>
                    <th className="px-4 py-2">Area Name</th>
                    <th className="px-4 py-2">City Name</th>
                    <th className="px-4 py-2">State Name</th>
                  </tr>
                </thead>
                <tbody>
                  {arealist.length > 0 ? (
                    arealist.map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                      >
                        <td className="px-4 py-2">{item.areaid}</td>
                        <td className="px-4 py-2">{item.area}</td>
                        <td className="px-4 py-2">{item.city2?.city}</td>
                        <td className="px-4 py-2">
                          {item.city2?.state1?.state}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-4 py-4 text-center text-gray-400"
                      >
                        No areas added yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
