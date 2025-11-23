import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

export default function Displchartgraphs() {
  const censusstaffsid = sessionStorage.getItem("censusstaffsid");
  const [censusdetailslist, setCensusdetailslist] = useState([]);

  useEffect(() => {
    getcensusstaffs();
  }, []);

  function getcensusstaffs() {
    axios
      .get(`http://localhost:8080/getcensusstaffs/${censusstaffsid}`)
      .then((res) => {
        const id = res.data.city3.cityid;
        getcensusdetails(id);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Failed to fetch staff details");
      });
  }

  function getcensusdetails(id) {
    axios
      .get(`http://localhost:8080/getcensusdetails/${id}`)
      .then((res) => {
        setCensusdetailslist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Failed to fetch census details");
      });
  }

  // 📊 Chart Data
  const genderData = [
    {
      name: "Male",
      value: censusdetailslist.reduce(
        (sum, item) => sum + (item.maleno || 0),
        0
      ),
    },
    {
      name: "Female",
      value: censusdetailslist.reduce(
        (sum, item) => sum + (item.femaleno || 0),
        0
      ),
    },
  ];

  const COLORS = ["#4F46E5", "#EC4899"];

  const populationData = censusdetailslist.map((item) => ({
    familyhead: item.familyhead,
    population:
      (item.maleno || 0) +
      (item.femaleno || 0) +
      (item.childrenno || 0) +
      (item.seniorno || 0),
  }));

  const literacyData = censusdetailslist.map((item) => ({
    familyhead: item.familyhead,
    literacy: item.literacyrate?.toLowerCase() === "yes" ? 1 : 0,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-blue-200 p-6">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-blue-800">
        🧾 Census Report Details
      </h2>

      {/* Cards Section */}
      {censusdetailslist.length === 0 ? (
        <p className="text-center text-gray-600 text-lg animate-pulse">
          No reports found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {censusdetailslist.map((item) => (
            <div
              key={item.censusid}
              className="bg-white/80 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all"
            >
              <h3 className="text-2xl font-bold text-indigo-800 mb-3 border-b-2 border-indigo-200 pb-2">
                👨‍👩‍👧 {item.familyhead}
              </h3>

              <div className="text-gray-700 text-sm space-y-2">
                <p>
                  <strong>📍 Address:</strong> {item.address}
                </p>
                <p>
                  <strong>📍 Area:</strong> {item.area3?.area}
                </p>
                <p>
                  <strong>📞 Phone:</strong> {item.phoneno}
                </p>
                <p>
                  <strong>🏠 House Type:</strong> {item.housetype}
                </p>
                <p>
                  <strong>👪 Total Family:</strong> {item.totalfamily}
                </p>
                <p>
                  <strong>🧍 Male:</strong> {item.maleno} |{" "}
                  <strong>👩 Female:</strong> {item.femaleno}
                </p>
                <p>
                  <strong>👧 Children:</strong> {item.childrenno} |{" "}
                  <strong>👴 Seniors:</strong> {item.seniorno}
                </p>
                <p>
                  <strong>📖 Literacy:</strong> {item.literacyrate}
                </p>
                <p>
                  <strong>💼 Occupation:</strong> {item.prioccupation}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Charts Section */}
      <div className="mt-16 bg-white p-10 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-10 text-indigo-700">
          📊 Census Analysis Charts
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 place-items-center">

          {/* Pie Chart */}
          <div className="w-full flex flex-col items-center">
            <h3 className="font-semibold mb-4 text-lg text-indigo-600">
              Gender Distribution
            </h3>
            <PieChart width={320} height={320}>
              <Pie
                data={genderData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={120}
                paddingAngle={4}
                dataKey="value"
              >
                {genderData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>

          {/* Population Bar Chart */}
          <div className="w-full flex flex-col items-center">
            <h3 className="font-semibold mb-4 text-lg text-indigo-600">
              Family-wise Population
            </h3>
            <BarChart width={380} height={300} data={populationData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="familyhead" tick={{ fontSize: 10 }} interval={0} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="population" fill="#4F46E5" />
            </BarChart>
          </div>

          {/* Literacy Bar Chart */}
          <div className="w-full flex flex-col items-center">
            <h3 className="font-semibold mb-4 text-lg text-indigo-600">
              Literacy Count (Yes Only)
            </h3>
            <BarChart width={380} height={300} data={literacyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="familyhead" tick={{ fontSize: 10 }} interval={0} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="literacy" fill="#10B981" />
            </BarChart>
          </div>

        </div>
      </div>
    </div>
  );
}
