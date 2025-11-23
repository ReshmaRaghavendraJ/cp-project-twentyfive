import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addcensusdeptstaffs() 
{
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [emailid, setEmailid] = useState("");
  const [qualification,setQualification]=useState('');
  const [phoneno, setPhoneno] = useState("");
  const [photo, setPhoto] = useState("");
 const [selectedstate, setSelectedstate] = useState("");
  const [selectedcity, setSelectedcity] = useState("");
  const [statelist, setStatelist] = useState([]);
  const [citylist, setCitylist] = useState([]);

  useEffect(() => {
    displayallstates();
  }, []);

  useEffect(() => {
    if (selectedstate) {
      getcity();
    }
  }, [selectedstate]);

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


  const Image = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const addcensusustaffs = (e) => {
    e.preventDefault();
    const obj = { name, designation,qualification, emailid, phoneno, photo, selectedcity };
    axios
      .post(`http://localhost:8080/addcensusustaffs/${selectedcity}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  };

  const clearAll = () => {
    setDesignation("");
    setEmailid("");
    setName("");
    setPhoneno("");
    setPhoto("");
    setQualification("");
    setSelectedcity("");
    setSelectedstate("");
  };




  return (
    <div>
      {/* Registration Form */}
      <div className="max-w-3xl mx-auto shadow-md py-6 px-8 bg-white rounded-lg">
        <h1 className="text-center text-2xl font-bold text-gray-900 mb-4">
      Add Census Department Staffs
        </h1>
        <form onSubmit={addcensusustaffs}>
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

          <div className="mb-3">
            <label className="block font-semibold mb-1">Census Staffs Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block font-semibold mb-1">Designation</label>
            <input
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
            />
          </div>


           <div className="mb-3">
            <label className="block font-semibold mb-1">Qualification</label>
            <input
              type="text"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block font-semibold mb-1">Email ID</label>
            <input
              type="email"
              value={emailid}
              onChange={(e) => setEmailid(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block font-semibold mb-1">Phone No</label>
            <input
              type="text"
              value={phoneno}
              onChange={(e) => setPhoneno(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
              required
            />
          </div>

          <div className="mb-3">
            <label className="block font-semibold mb-1">Upload Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={Image}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-2 rounded-md hover:bg-blue-700 transition"
          >
            Add Census Staffs
          </button>
        </form>
      </div>
    </div>
  );
}
