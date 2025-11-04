import React from 'react'
import Form from './Form'
import { Link } from '@mui/material'
import AttachFileIcon from '@mui/icons-material/AttachFile';
import SendIcon from '@mui/icons-material/Send';
import AssignmentIcon from '@mui/icons-material/Assignment';
import './student.css'
import firebase from "./firebase";
import Video from '../assets/stu4.mp4'
import {useState,useEffect} from "react";
import {ref,uploadBytes} from "firebase/storage";
import {storage} from "./firebase";
import axios from "axios";
import { firestore } from './firebase';
import {collection, getDocs} from 'firebase/firestore'
import swal from 'sweetalert';

function Student (props) {
  const [assignments,setAssignments]=useState([]);
  const assignmentsCollectionRef=collection(firestore,'assignment');
  useEffect(()=>{
    const getAssignments=async()=>{
      const data=await getDocs(assignmentsCollectionRef);
      setAssignments(data.docs.map((doc)=>({...doc.data(),id:doc.id})))
    }
    getAssignments();
  },[])
  
  const baseUrl='http://127.0.0.1:5000';
  const path='/data';
  const[fileUpload,setFileUpload]=useState(null);
  
  const uploadFile=()=>{
    if(fileUpload==null)return swal("!","File Not Uploaded","error");
    const fileRef=ref(storage,`${fileUpload.name}`);
    const metadata = {
      contentType: 'application/pdf'
    };
    
    uploadBytes(fileRef,fileUpload,metadata).then(()=>{
      swal("Yay","File Uploaded successfully","success").then(()=>{
        window.location.reload(true);
      })
      
    })
  }

  useEffect(()=>{
    async function fetchFile(){
      const res=await axios.get(`${baseUrl}${path}`);
    }
    fetchFile()
  },[]);
  
  return (
    <div>
         <div className='vid_study'>
        <video autoPlay loop muted id='video'>
                <source src={Video} type='video/mp4' />
            </video>
        </div>
      <div className='student_page'>
      <h1 className='stu_title'>Student Page</h1>
      <h4>You can view your Assignment and attempt it !!!</h4>
      <p style={{color: 'red'}}> Submit your assignment as "USN.pdf"</p>
      <br></br>
      <ul >
        
        {assignments.map((assign)=>{return(
          <div><div className='announce'><AssignmentIcon/><b>Announcement</b><br/><br/>
          {assign.name}<br/></div>
          
          <br/>{/*
            <label class="custom-file-upload">
              <input type="file" />
           
              <AttachFileIcon />Attach file
        </label>*/}<div class="container">
      <input id="tag" type="file" onChange={(event)=>{setFileUpload(event.target.files[0]);}} name="upload_btn" class="upload-box"/>
      {/* <input type="file" onChange={(event)=>{setFileUpload(event.target.files[0]);}}></input> */}
      <SendIcon onClick={uploadFile} className='send'  />
      
       
        {/* <button onClick={uploadFile}>Send</button> */}
            
            </div>
            </div>
        )})}
      </ul>
      </div>
      
 </div>
  )
}

export default Student