import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addcensusdetails() {
  const [address, setAddress] = useState("");
  const [housetype, setHousetype] = useState("");
  const [ownership, setOwnership] = useState("");
  const [familyhead, setFamilyhead] = useState("");
  const [totalfamily, setTotalfamily] = useState("");
  const [maleno, setMaleno] = useState("");
  const [femaleno, setFemaleno] = useState("");
  const [childrenno, setChildrenno] = useState("");
  const [seniorno, setSeniorno] = useState("");
  const [literacyrate, setLiteracyrate] = useState("");
  const [prioccupation, setPrioccupation] = useState("");
  const [avgmonthlyincome, setAvgmonthlyincome] = useState("");
  const [region, setRegion] = useState("");
  const [category, setCategory] = useState("");
  const [caste, setCaste] = useState("");
  const [electricityconn, setElectricityconn] = useState("");
  const [watersupply, setWatersupply] = useState("");
  const [toiletfacility, setToiletfacility] = useState("");
  const [internetaccess, setInternetaccess] = useState("");
  const [vehicleowned, setVehicleowned] = useState("");
  const [disabilityfamily, setDisabilityfamily] = useState("");
  const [arealist, setArealist] = useState([]);
  const [selectedarea, setSelectedarea] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const staffsid = sessionStorage.getItem("staffsid");

  useEffect(() => {
    getteachingstaffs();
  }, []);

  function addcensusdetails(e) {
    e.preventDefault();
    const obj = {
      selectedarea,
      address,
      housetype,
      ownership,
      familyhead,
      phoneno,
      totalfamily,
      maleno,
      femaleno,
      childrenno,
      seniorno,
      literacyrate,
      prioccupation,
      avgmonthlyincome,
      region,
      category,
      caste,
      electricityconn,
      watersupply,
      toiletfacility,
      internetaccess,
      vehicleowned,
      disabilityfamily,
    };

    axios
      .post(`http://localhost:8080/addcensusdetails/${selectedarea}`, obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }

  function clearAll() {
    setSelectedarea("");
    setAddress("");
    setAvgmonthlyincome("");
    setCaste("");
    setCategory("");
    setChildrenno("");
    setDisabilityfamily("");
    setElectricityconn("");
    setFamilyhead("");
    setFemaleno("");
    setHousetype("");
    setInternetaccess("");
    setLiteracyrate("");
    setMaleno("");
    setOwnership("");
    setPrioccupation("");
    setRegion("");
    setTotalfamily("");
    setSeniorno("");
    setWatersupply("");
    setToiletfacility("");
    setVehicleowned("");
    setPhoneno("");
  }

  function getarea(id) {
    axios
      .get(`http://localhost:8080/getarea/${id}`)
      .then((res) => {
        setArealist(res.data);
      })
      .catch((err) => {
        toast.error(err.response.data);
      });
  }

  function getteachingstaffs()
  {
       axios
      .get(`http://localhost:8080/getteachingstaffs/${staffsid}`)
      .then((res) => {
        const id = res.data.schools2.area2?.city2?.cityid;
        getarea(id);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Failed to fetch staff details");
      });
  }

  return (
    <div className="my-8 px-4">
      <div className="container mx-auto max-w-4xl bg-white dark:bg-gray-800 shadow-md p-6 rounded-lg border border-emerald-500">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Add Census Details
        </h1>

        <form onSubmit={addcensusdetails} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Select Area */}
          <div>
            <label className="block font-semibold mb-1">Select Area</label>
            <select
              value={selectedarea}
              onChange={(e) => setSelectedarea(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="">-- Choose Area --</option>
              {arealist.map((item, index) => (
                <option key={index} value={item.areaid}>
                  {item.areaid} - {item.area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Family Head</label>
            <input
              type="text"
              value={familyhead}
              onChange={(e) => setFamilyhead(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Phone Number</label>
            <input
              type="text"
              value={phoneno}
              onChange={(e) => setPhoneno(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-semibold mb-1">Address</label>
            <textarea
              rows={4}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">House Type</label>
            <input
              type="text"
              value={housetype}
              onChange={(e) => setHousetype(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

      <div>
      <label className="block font-semibold mb-1">Ownership Type</label>
      <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Yes"
        name="ownership"
        onChange={(e) => setOwnership(e.target.value)}
        checked={ownership === "Yes"}
        className="accent-blue-600"
      />
      Yes    
      </label>

       <label className="flex items-center gap-2">
      <input
        type="radio"
        value="No"
        name="ownership"
        onChange={(e) => setOwnership(e.target.value)}
        checked={ownership === "No"}
        className="accent-blue-600"
      />
      Yes    
      </label>
          </div>

          <div>
            <label className="block font-semibold mb-1">Total Family Members</label>
            <input
              type="text"
              value={totalfamily}
              onChange={(e) => setTotalfamily(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">No. of Males</label>
            <input
              type="text"
              value={maleno}
              onChange={(e) => setMaleno(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">No. of Females</label>
            <input
              type="text"
              value={femaleno}
              onChange={(e) => setFemaleno(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">No. of Children</label>
            <input
              type="text"
              value={childrenno}
              onChange={(e) => setChildrenno(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">No. of Senior Citizens</label>
            <input
              type="text"
              value={seniorno}
              onChange={(e) => setSeniorno(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Literacy Rate</label>
              <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Yes"
        name="literacyrate"
        onChange={(e) => setLiteracyrate(e.target.value)}
        checked={literacyrate === "Yes"}
        className="accent-blue-600"
      />
      Yes
    </label>

     <label className="flex items-center gap-2">
      <input
        type="radio"
        value="No"
        name="literacyrate"
        onChange={(e) => setLiteracyrate(e.target.value)}
        checked={literacyrate === "No"}
        className="accent-blue-600"
      />
      No
    </label>
          </div>

        

          <div>
            <label className="block font-semibold mb-1">Primary Occupation</label>
            <input
              type="text"
              value={prioccupation}
              onChange={(e) => setPrioccupation(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Average Monthly Income</label>
            <input
              type="text"
              value={avgmonthlyincome}
              onChange={(e) => setAvgmonthlyincome(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Religion</label>
            <input
              type="text"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>

          <div>
  <label className="block font-semibold mb-2">Category</label>

  <div className="flex flex-col gap-2">
    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="GEN"
        name="category"
        onChange={(e) => setCategory(e.target.value)}
        checked={category === "GEN"}
        className="accent-blue-600"
      />
      GEN
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="OBC"
        name="category"
        onChange={(e) => setCategory(e.target.value)}
        checked={category === "OBC"}
        className="accent-blue-600"
      />
      OBC
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="SC"
        name="category"
        onChange={(e) => setCategory(e.target.value)}
        checked={category === "SC"}
        className="accent-blue-600"
      />
      SC
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="ST"
        name="category"
        onChange={(e) => setCategory(e.target.value)}
        checked={category === "ST"}
        className="accent-blue-600"
      />
      ST
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="EWS"
        name="category"
        onChange={(e) => setCategory(e.target.value)}
        checked={category === "EWS"}
        className="accent-blue-600"
      />
      EWS
    </label>
  </div>
</div>

    <div className="flex flex-col gap-2">
      <label className="block font-semibold mb-1">Caste</label>
    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="2A"
        name="caste"
        onChange={(e)=>setCaste(e.target.value)}
        checked={caste === "2A"}
        className="accent-blue-600"
      />
      2A
    </label>

     <label className="flex items-center gap-2">
      <input
        type="radio"
        value="2B"
        name="caste"
        onChange={(e) => setCaste(e.target.value)}
        checked={caste === "2B"}
        className="accent-blue-600"
      />
      2B
    </label>

      <label className="flex items-center gap-2">
      <input
        type="radio"
        value="3A"
        name="caste"
        onChange={(e) => setCaste(e.target.value)}
        checked={caste === "3A"}
        className="accent-blue-600"
      />
      3A
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="3B"
        name="caste"
        onChange={(e) => setCaste(e.target.value)}
        checked={caste === "3B"}
        className="accent-blue-600"
      />
      3B
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="3B"
        name="caste"
        onChange={(e) => setCaste(e.target.value)}
        checked={caste === "3B"}
        className="accent-blue-600"
      />
      3B
    </label>

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Other"
        name="caste"
        onChange={(e) => setCaste(e.target.value)}
        checked={caste === "Other"}
        className="accent-blue-600"
      />
      Other
    </label>
          </div>

          <div>
            <label className="block font-semibold mb-1">Electricity Connection</label>
              <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Yes"
        name="electricityconn"
        onChange={(e) => setElectricityconn(e.target.value)}
        checked={electricityconn === "Yes"}
        className="accent-blue-600"
      />
      Yes
    </label>


     <label className="flex items-center gap-2">
      <input
        type="radio"
        value="No"
        name="electricityconn"
        onChange={(e) => setElectricityconn(e.target.value)}
        checked={electricityconn === "No"}
        className="accent-blue-600"
      />
      No
    </label>
          </div>

          <div>
            <label className="block font-semibold mb-1">Water Supply</label>
            <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Yes"
        name="watersupply"
        onChange={(e) => setWatersupply(e.target.value)}
        checked={watersupply === "Yes"}
        className="accent-blue-600"
      />
      Yes
    </label>
        <label className="flex items-center gap-2">
      <input
        type="radio"
        value="No"
        name="watersupply"
        onChange={(e) => setWatersupply(e.target.value)}
        checked={watersupply === "No"}
        className="accent-blue-600"
      />
      No
    </label> 
          </div>

          <div>
            <label className="block font-semibold mb-1">Toilet Facility</label>
            <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Yes"
        name="toiletfacility"
        onChange={(e) => setToiletfacility(e.target.value)}
        checked={toiletfacility === "Yes"}
        className="accent-blue-600"
      />
      Yes
    </label> 
    
    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="No"
        name="toiletfacility"
        onChange={(e) => setToiletfacility(e.target.value)}
        checked={toiletfacility === "No"}
        className="accent-blue-600"
      />
      No
    </label> 
    </div>

      <div>
      <label className="block font-semibold mb-1">Internet Access</label>
      <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Yes"
        name="internetaccess"
        onChange={(e) => setInternetaccess(e.target.value)}
        checked={internetaccess === "Yes"}
        className="accent-blue-600"
      />
      Yes
    </label> 

    <label className="flex items-center gap-2">
      <input
        type="radio"
        value="No"
        name="internetaccess"
        onChange={(e) => setInternetaccess(e.target.value)}
        checked={internetaccess === "No"}
        className="accent-blue-600"
      />
      No
    </label> 
    </div>

          <div>
            <label className="block font-semibold mb-1">Vehicle Owned</label>
            <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Yes"
        name="vehicleowned"
        onChange={(e) => setVehicleowned(e.target.value)}
        checked={vehicleowned === "Yes"}
        className="accent-blue-600"
      />
      Yes
    </label> 

     <label className="flex items-center gap-2">
      <input
        type="radio"
        value="No"
        name="vehicleowned"
        onChange={(e) => setVehicleowned(e.target.value)}
        checked={vehicleowned === "No"}
        className="accent-blue-600"
      />
      No
    </label> 
          </div>

          <div>
            <label className="block font-semibold mb-1">Disability in Family</label>
             <label className="flex items-center gap-2">
      <input
        type="radio"
        value="Yes"
        name="disabilityfamily"
        onChange={(e) => setDisabilityfamily(e.target.value)}
        checked={disabilityfamily === "Yes"}
        className="accent-blue-600"
      />
      Yes
    </label> 

     <label className="flex items-center gap-2">
      <input
        type="radio"
        value="No"
        name="disabilityfamily"
        onChange={(e) => setDisabilityfamily(e.target.value)}
        checked={disabilityfamily === "No"}
        className="accent-blue-600"
      />
      No
    </label> 
          </div>

          <div className="md:col-span-2 text-center mt-4">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
            >
              Add Census Details +
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
