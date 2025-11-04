import React from 'react'
import { Link } from "react-router-dom"
import Form from './Form'
import './teacher.css'
import Video from '../assets/teach1.mp4'
import { firestore } from './firebase';
import {collection, getDocs} from 'firebase/firestore'
import  { useState, useRef ,useEffect} from 'react'
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';


function Teacher (props){
  const [assignments,setAssignments]=useState([]);
  const assignmentsCollectionRef=collection(firestore,'assignment');
  
  useEffect(()=>{
    const getAssignments=async()=>{
      const data=await getDocs(assignmentsCollectionRef);
      setAssignments(data.docs.map((doc)=>({...doc.data(),id:doc.id})))
        
      
    }

    getAssignments();
  },[])
  
  return (
    
    <div className="bck" 
    style={{ 
    //   backgroundImage: `url("https://images.unsplash.com/photo-1572061487381-7d2f92b2b5c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHw%3D&auto=format&fit=crop&w=500&q=60")` ,
    // // background:"linear-gradient(90deg, rgba(57,37,31,1) 0%, rgba(85,84,84,1) 39%, rgba(27,27,27,1) 82%)",
    // // // backgroundColor:"#3b393a",
    // width:"100%",height:"80vh",
    // backgroundO: "no-repeat",backgroundSize:"cover"
   
     }}>
        <div className='vid_teach'>
        <video autoPlay loop muted id='video'>
                <source src={Video} type='video/mp4' />
            </video>
        </div>
      <div className='teacher_page'>
    
        <h1 className='title'>Teachers Page</h1>
        <div>
          <p className='para'>Welcome to the page , You can do the announcement here and can attact files so that the students can view your announcements.</p>
    
          
          <br />
       
          <Form />
       <br></br>
          {/* <div className='score_div'>
            <label className='score_label'>
              <Link to="/teacher/viewScore"><SchoolIcon className="score" /></Link><br />
              scores
            </label>
          </div>  */}
          <ul className='bgColor'>
            {assignments.map((assign)=>{return(
              <p className="announcement" ><AssignmentIcon/><b>Assignment</b><br/><br/> {assign.name}</p>
            );
            })}
            
            <br />
          </ul>
   

        </div>
      </div>
    </div>
  )
}

export default Teacher