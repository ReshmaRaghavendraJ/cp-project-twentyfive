import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addteachingstaffs()
 {
   const[name,setName]=useState('');
   const[emailid,setEmailid]=useState('');
   const[phoneno,setPhoneno]=useState('');
   const[pic,setPic]=useState('');
   const[schoollist,setSchoollist]=useState([]);
   const[selectedschool,setSelectedschool]=useState('');
   const censusstaffsid = sessionStorage.getItem("censusstaffsid");


  useEffect(()=>{
    getcensusstaffs();
  },[])


   function getcensusstaffs() {
    axios
      .get(`http://localhost:8080/getcensusstaffs/${censusstaffsid}`)
      .then((res) => {
        const id = res.data.city3.cityid;
        getschools(id);
      })
      .catch((err) => {
        toast.error(err.response?.data || "Failed to fetch staff details");
      });
  }

  function addteachingstaffs(e)  /* Add City Details */
  {
    const obj={selectedschool,name,pic,phoneno,emailid};
    e.preventDefault();
       axios
      .post(`http://localhost:8080/addteachingstaffs/${selectedschool}`,obj)
      .then((res) => {
        toast.success(res.data);
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  }


  function clearAll()
  {
      setSelectedschool("");
      setEmailid("");
      setName("");
      setPhoneno("");
      setPic("");
  }

  function getschools(id)  /* Display Schools */
  {
      axios
          .get(`http://localhost:8080/getschools/${id}`)
          .then((res)=>{
            setSchoollist(res.data);
          })
          .catch((err)=>{
            toast.error(err.response.data);
          });
  }


    const Image = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPic(reader.result);
      reader.readAsDataURL(file);
    }
  };
      

  return (
    <div className="my-5 px-4  ">
      <div className="container mx-auto mr-5 max-w-4xl mt-2">
        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Form Section (Left) */}
          <div className="flex-1 bg-white dark:bg-gray-800 shadow-md p-6 rounded-md border border-emerald-500">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">Add Teaching Staffs</h1>
            <form> 
              <div className="mb-4">
             <label htmlFor="usertype" className="block text-gray-700 font-medium mb-1">
                Select School
              </label>
              <select className="w-full border border-gray-300 rounded-md py-2 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" value={selectedschool} onChange={(e)=>setSelectedschool(e.target.value)}>
                <option key={0}>--Choose Options--</option>
                {
                schoollist.map((item,index)=>(
                    <option key={index} value={item.schoolsid}>{item.schoolsid}-{item.schoolname}-{item?.area2?.area}</option>
                  ))
                }
              </select>
              </div>

              <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
                Enter Name:
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                id="name"
                className="block w-full border border-blue-600 outline-emerald-800 px-3 py-2 text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-4"
              />

              <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
                Enter Phoneno:
              </label>
              <input
                type="text"
                value={phoneno}
                onChange={(e) => setPhoneno(e.target.value)}
                id="name"
                className="block w-full border border-blue-600 outline-emerald-800 px-3 py-2 text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-4"
              />


              <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
                Enter Emailid:
              </label>
              <input
                type="text"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                id="name"
                className="block w-full border border-blue-600 outline-emerald-800 px-3 py-2 text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-4"
              />

            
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
                className="px-4 py-2 bg-blue-600 hover:bg-blue-600 transition rounded-md text-white font-semibold text-sm sm:text-md shadow-md" onClick={addteachingstaffs}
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
