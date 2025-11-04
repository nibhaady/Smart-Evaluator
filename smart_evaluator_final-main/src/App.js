import {  BrowserRouter as Router, Route, Routes } from "react-router-dom";
import {useState} from 'react'
import Home from "./components/Home";
import Teacher from "./components/Teacher";
import Student from "./components/Student";
import Score from "./components/Score";
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";



import './App.css'
function App() {
  const [announcement,setAnnouncement]=useState([])
  function announceHandler(newAnnouncement){
      setAnnouncement((prevArray)=>{
          return[newAnnouncement,...prevArray]
      })
  }
  return (
    <div className="App">
      <Router>
      <Navbar />
       <Routes>
         <Route   path="/" element={<Hero/>}/> 
         <Route  path="/teacher" element={<Teacher onAnnouncement={announceHandler} announcements={announcement}/>}   />   
         <Route  path="/student" element={<Student announcements={announcement}/>}   />  
         <Route path="/teacher/viewScore" element={<Score/>}/>
      </Routes>
       </Router>
     
    </div>
  );
}

export default App;