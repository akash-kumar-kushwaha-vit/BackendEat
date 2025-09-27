import React from 'react'
import Navbar from './components/Navbar/Navbar'
import SideBar from './components/SideBar/SideBar'
import { Route, Routes } from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Oder from './pages/Oder/Oder'
import { ToastContainer} from 'react-toastify';
import 'react-toastify/ReactToastify.css';
export default function App() {
const url="http://localhost:4000";

  return (
    <div>
      <ToastContainer />
      <Navbar />
     <hr />
     <div className="app-content">
      <SideBar />
     <Routes>
      <Route path='/add' element={<Add url={url} />}/>
      <Route path='/list' element={<List  url={url} />}/>
      <Route path='/orders' element={<Oder  url={url} />}/>
     </Routes>
     </div>

    </div>
  )
}
