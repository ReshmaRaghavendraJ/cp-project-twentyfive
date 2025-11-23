import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewreslt() {
  const [censusdetailslist, setCensusdetailslist] = useState([]);

  useEffect(() => {
    displayallcensusdetails();
  }, []);

  function displayallcensusdetails() {
    axios
      .get("http://localhost:8080/displayallcensusdetails")
      .then((res) => {
        setCensusdetailslist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-blue-200 p-6">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-blue-800 drop-shadow-sm tracking-wide">
        🧾 Census Report Details
      </h2>

      {censusdetailslist.length === 0 ? (
        <p className="text-center text-gray-600 text-lg animate-pulse">
          No reports found.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {censusdetailslist.map((item) => (
            <div
              key={item.censusid}
              className="bg-white/90 backdrop-blur-lg rounded-3xl p-6 shadow-xl border border-indigo-100 
              hover:shadow-2xl hover:scale-[1.03] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
                  👨‍👩‍👧 {item.familyhead}
                </h3>

                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full shadow">
                  ID: {item.censusid}
                </span>
              </div>

              <div className="space-y-3 text-gray-700 text-[15px] leading-relaxed">
                <p><strong>📍 Address:</strong> {item.address}</p>
                <p><strong>🗺 Area:</strong> 
                  <span className="ml-1 px-2 py-[2px] text-xs bg-blue-100 text-blue-700 rounded-full">
                    {item.area3?.area}
                  </span>
                </p>

                <p><strong>📞 Phone:</strong> {item.phoneno}</p>
                <p><strong>🏠 House Type:</strong> {item.housetype}</p>
                
                <p><strong>👪 Family Size:</strong> {item.totalfamily}</p>

                <div className="flex items-center gap-4">
                  <p><strong>🧍 Male:</strong> {item.maleno}</p>
                  <p><strong>👩 Female:</strong> {item.femaleno}</p>
                </div>

                <div className="flex items-center gap-4">
                  <p><strong>👧 Children:</strong> {item.childrenno}</p>
                  <p><strong>👴 Seniors:</strong> {item.seniorno}</p>
                </div>

                <p>
                  <strong>📖 Literacy:</strong>{" "}
                  <span
                    className={`px-2 py-[2px] text-xs rounded-full ${
                      item.literacyrate?.toLowerCase() === "yes"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.literacyrate}
                  </span>
                </p>

                <p><strong>💼 Occupation:</strong> {item.prioccupation}</p>
                <p><strong>💰 Income:</strong> ₹{item.avgmonthlyincome}</p>
                <p><strong>🏞 Region:</strong> {item.region}</p>
                <p><strong>🧾 Category:</strong> {item.category}</p>
                <p><strong>🎫 Caste:</strong> {item.caste}</p>

                <div className="grid grid-cols-2 gap-2 pt-2 text-sm">
                  <p><strong>⚡ Electricity:</strong> {item.electricityconn}</p>
                  <p><strong>🚰 Water:</strong> {item.watersupply}</p>
                  <p><strong>🚽 Toilet:</strong> {item.toiletfacility}</p>
                  <p><strong>🌐 Internet:</strong> {item.internetaccess}</p>
                  <p><strong>🚗 Vehicle:</strong> {item.vehicleowned}</p>
                  <p><strong>🧑‍🦽 Disability:</strong> {item.disabilityfamily}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
