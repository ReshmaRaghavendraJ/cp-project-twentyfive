import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addstates()
 {
  const [state, setState] = useState('');
  const [statelist, setStatelist] = useState([]);


  useEffect(()=>{
    displayallstates();
  },[])

  function Addstate(e)  /* Add State */
  {
    e.preventDefault();
    const obj={state};
       axios
          .post("http://localhost:8080/Addstate",obj)
          .then((res)=>{
            toast.success(res.data);
            displayallstates();
            clearAll();
          })
          .catch((err)=>{
            toast.error(err.response.data);
          });
  }

function clearAll()
{
    setState("");
}


  function displayallstates()  /* Display All State */
  {
      axios
          .get("http://localhost:8080/displayallstates")
          .then((res)=>{
            setStatelist(res.data);
          })
          .catch((err)=>{
            toast.error(err.response.data);
          });
  }




  return (
    <div className="my-1 px-4 ">
      <div className="container mx-auto mr-5 max-w-4xl mt-2">
        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Form Section (Left) */}
          <div className="flex-1 bg-white dark:bg-gray-800 shadow-md p-6 rounded-md border border-emerald-500">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">Add State</h1>
            <form> 
              <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
                Enter State Name:
              </label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                id="name"
                className="block w-full border border-blue-600 outline-emerald-800 px-3 py-2 text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-4"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-600 transition rounded-md text-white font-semibold text-sm sm:text-md shadow-md" onClick={Addstate}
              >
                Add +
              </button>
            </form>
          </div>

          {/* Table Section (Right) */}
          <div className="flex-1 bg-white dark:bg-gray-800 shadow-md p-6 rounded-md border border-gray-300">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">State List</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left text-gray-700 dark:text-gray-200">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-4 py-2">State ID</th>
                    <th className="px-4 py-2">State Name</th>
                  </tr>
                </thead>
                <tbody>
                  {statelist.length > 0 ? (
                    statelist.map((item, index) => (
                      <tr key={index} className="border-b border-gray-300 dark:border-gray-600">
                        <td className="px-4 py-2">{item.stateid}</td>
                          <td className="px-4 py-2">{item.state}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="px-4 py-2 text-center text-gray-400">
                        No states added yet.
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
