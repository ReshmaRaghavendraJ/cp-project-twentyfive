import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function Comparetwostates() {
  const [statelist, setStatelist] = useState([]);
  const [selectedState1, setSelectedState1] = useState("");
  const [selectedState2, setSelectedState2] = useState("");
  const [state1Data, setState1Data] = useState(null);
  const [state2Data, setState2Data] = useState(null);

  const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#0088FE"];

  useEffect(() => {
    displayAllStates();
  }, []);

  function displayAllStates() {
    axios
      .get("http://localhost:8080/displayallstates")
      .then((res) => {
        setStatelist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Error fetching states");
      });
  }

  async function handleCompare() {
    if (!selectedState1 || !selectedState2) {
      toast.warn("Please select both states before comparing.");
      return;
    }

    if (selectedState1 === selectedState2) {
      toast.error("Both states should not be the same!");
      return;
    }

    try {
      const [res1, res2] = await Promise.all([
        axios.get(`http://localhost:8080/getcensusbystate/${selectedState1}`),
        axios.get(`http://localhost:8080/getcensusbystate/${selectedState2}`),
      ]);
      setState1Data(res1.data);
      setState2Data(res2.data);
      toast.success("Census data loaded successfully!");
    } catch (err) {
      toast.error("Error fetching census data for selected states");
    }
  }

  // Example chart data format
  const getChartData = () => {
    if (!state1Data || !state2Data) return [];

    return [
      { name: "Population", [state1Data.state]: state1Data.population, [state2Data.state]: state2Data.population },
      { name: "Male", [state1Data.state]: state1Data.male, [state2Data.state]: state2Data.male },
      { name: "Female", [state1Data.state]: state1Data.female, [state2Data.state]: state2Data.female },
      { name: "Literates", [state1Data.state]: state1Data.literates, [state2Data.state]: state2Data.literates },
    ];
  };

  const chartData = getChartData();

  return (
    <>
      <h1 className="text-3xl font-bold text-center my-6 text-emerald-700">
        Compare Two States Census
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* First State */}
        <div className="bg-white dark:bg-gray-800 shadow-md p-6 rounded-md border border-emerald-500">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Select First State
          </h2>
          <select
            className="w-full border border-gray-300 rounded-md py-2 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            value={selectedState1}
            onChange={(e) => setSelectedState1(e.target.value)}
          >
            <option value="">--Choose Option--</option>
            {statelist.map((item, index) => (
              <option key={index} value={item.stateid}>
                {item.stateid} - {item.state}
              </option>
            ))}
          </select>
        </div>

        {/* Second State */}
        <div className="bg-white dark:bg-gray-800 shadow-md p-6 rounded-md border border-emerald-500">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
            Select Second State
          </h2>
          <select
            className="w-full border border-gray-300 rounded-md py-2 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            value={selectedState2}
            onChange={(e) => setSelectedState2(e.target.value)}
          >
            <option value="">--Choose Option--</option>
            {statelist.map((item, index) => (
              <option key={index} value={item.stateid}>
                {item.stateid} - {item.state}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Compare Button */}
      <div className="flex justify-center mt-6">
        <button
          onClick={handleCompare}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2 rounded-md shadow-md"
        >
          Compare States
        </button>
      </div>

      {/* Charts */}
      {state1Data && state2Data && (
        <div className="mt-10 space-y-12">
          {/* Bar Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-center text-xl font-semibold mb-4">
              📊 Census Comparison (Bar Chart)
            </h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey={state1Data.state} fill="#0088FE" />
                <Bar dataKey={state2Data.state} fill="#FF8042" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Charts for both states */}
          <div className="grid md:grid-cols-2 gap-6">
            {[state1Data, state2Data].map((data, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-center text-xl font-semibold mb-4">
                  🍕 {data.state} Census Distribution
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Male", value: data.male },
                        { name: "Female", value: data.female },
                        { name: "Literates", value: data.literates },
                      ]}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={100}
                      label
                    >
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
