import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Home from './Components/Home';
import About from './Components/About';
import Login from './Components/Login';
import Contact from './Components/Contact';
import Admindashboard from './Components/Admindashboard';
import Addstates from './Components/Addstates';
import Addcity from './Components/Addcity';
import Addarea from './Components/Addarea';
import Addcensusdeptstaffs from './Components/Addcensusdeptstaffs';
import Viewresult from './Components/Viewresult';
import Censusstaffsdashboard from './Components/Censusstaffsdashboard';
import Teachingstaffsdashboard from './Components/Teachingstaffsdashboard';
import { ToastContainer } from 'react-toastify';
import Addschools from './Components/Addschools';
import Addteachingstaffs from './Components/Addteachingstaffs';
import Addcensusdetails from './Components/Addcensusdetails';
import Viewreports from './Components/Viewreports';
import Comparetwostates from './Components/Comparetwostates';
import Displchartgraphs from './Components/Displaychartgraphs';
import Updatepassword from './Components/Updatepassword';
import Updatepasswd from './Components/Updatepasswd';




export default function App()
 {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/Contact" element={<Contact/>}/>

        <Route path="Admindashboard" element={<Admindashboard/>}>
        <Route path="Addstates" element={<Addstates/>}/>
        <Route path="Addcity" element={<Addcity/>}/>
        <Route path="Addarea" element={<Addarea/>}/>
        <Route path="Addcensusdeptstaffs" element={<Addcensusdeptstaffs/>}/>
        <Route path="Comparetwostates" element={<Comparetwostates/>}/>
        <Route path="Viewresult" element={<Viewresult/>}/>
        </Route>

        <Route path="Censusstaffsdashboard" element={<Censusstaffsdashboard/>}>
        <Route path="Addschools" element={<Addschools/>}/>
        <Route path="Addteachingstaffs" element={<Addteachingstaffs/>}/>
        <Route path="Viewreports" element={<Viewreports/>}/>
        <Route path="Displchartgraphs" element={<Displchartgraphs/>}/>
        <Route path="Updatepassword" element={<Updatepassword/>}/>
        </Route>

        <Route path="Teachingstaffsdashboard" element={<Teachingstaffsdashboard/>}>
         <Route path="Addcensusdetails" element={<Addcensusdetails/>}/>
         <Route path="Updatepasswd" element={<Updatepasswd/>}/>
        </Route>
      </Routes>
    </Router>
    <ToastContainer/>
    </>
  )
}
