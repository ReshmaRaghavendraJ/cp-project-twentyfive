import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewreports() {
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

  return (
    <div className="min-h-screen  bg-gradient-to-br from-blue-50 via-indigo-100 to-blue-200 p-6">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-blue-800 drop-shadow-sm tracking-wide">
        🧾 Census Report Details
      </h2>

      {censusdetailslist.length === 0 ? (
        <p className="text-center text-gray-600 text-lg animate-pulse">
          No reports found.
        </p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-cols-3 gap-8">
          {censusdetailslist.map((item) => (
            <div
              key={item.censusid}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border border-blue-100 p-6 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-indigo-800 mb-3 border-b-2 border-indigo-200 pb-2 flex items-center gap-2">
                👨‍👩‍👧 {item.familyhead}
              </h3>

              <div className="text-gray-700 text-sm space-y-2">
                <p><strong>📍 Address:</strong> {item.address}</p>
                <p><strong>📍 Area:</strong> {item.area3?.area}</p>
                <p><strong>📞 Phone:</strong> {item.phoneno}</p>
                <p><strong>🏠 House Type:</strong> {item.housetype}</p>
                <p><strong>👪 Total Family:</strong> {item.totalfamily}</p>
                <p>
                  <strong>🧍 Male:</strong> {item.maleno} |{" "}
                  <strong>👩 Female:</strong> {item.femaleno}
                </p>
                <p>
                  <strong>👧 Children:</strong> {item.childrenno} |{" "}
                  <strong>👴 Seniors:</strong> {item.seniorno}
                </p>
                <p><strong>📖 Literacy:</strong> {item.literacyrate}</p>
                <p><strong>💼 Occupation:</strong> {item.prioccupation}</p>
                <p><strong>💰 Income:</strong> ₹{item.avgmonthlyincome}</p>
                <p><strong>🏞 Region:</strong> {item.region}</p>
                <p><strong>🧾 Category:</strong> {item.category}</p>
                <p><strong>🎫 Caste:</strong> {item.caste}</p>
                <p><strong>⚡ Electricity:</strong> {item.electricityconn}</p>
                <p><strong>🚰 Water Supply:</strong> {item.watersupply}</p>
                <p><strong>🚽 Toilet:</strong> {item.toiletfacility}</p>
                <p><strong>🌐 Internet:</strong> {item.internetaccess}</p>
                <p><strong>🚗 Vehicle Owned:</strong> {item.vehicleowned}</p>
                <p><strong>🧑‍🦽 Disability:</strong> {item.disabilityfamily}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
