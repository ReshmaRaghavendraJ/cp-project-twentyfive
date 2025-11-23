import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addschools()
 {
  const [arealist, setArealist] = useState([]);
  const [selectedstate, setSelectedstate] = useState("");
  const [selectedcity, setSelectedcity] = useState("");
  const [statelist, setStatelist] = useState([]);
  const [citylist, setCitylist] = useState([]);
  const[selectedarea,setSelectedarea]=useState('');
  const[schoolname,setSchoolname]=useState('');


  useEffect(() => {
    displayallstates();
  }, []);

  useEffect(() => {
    if (selectedstate) {
      getcity();
    }
  }, [selectedstate]);


  useEffect(()=>{
    if(selectedcity){
    getarea();
    }
  },[selectedcity]);


  function addschools(e) {
    debugger
    e.preventDefault();
    const obj = { selectedarea, schoolname };
    axios
      .post(`http://localhost:8080/addschools/${selectedarea}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function clearAll() {
    setSelectedcity("");
    setSelectedstate("");
    setSelectedarea("");
    setSchoolname("");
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

    function getarea() {
    axios
      .get(`http://localhost:8080/getarea/${selectedcity}`)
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
              Add Schools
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

                  {/* Area Dropdown*/}
               <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">
                  Select Area
                </label>
                <select
                  value={selectedarea}
                  onChange={(e) => setSelectedarea(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Choose Area --</option>
                  {arealist.map((item, index) => (
                    <option key={index} value={item.areaid}>
                      {item.areaid} - {item.area}
                    </option>
                  ))}
                </select>
              </div>



              {/* School Name */}
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-1">
                  Enter School Name
                </label>
                <input
                  type="text"
                  value={schoolname}
                  onChange={(e) => setSchoolname(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition"
                onClick={addschools}
              >
                Add +
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
