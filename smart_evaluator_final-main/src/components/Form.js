import React from 'react'
import './form.css'
import SendIcon from '@mui/icons-material/Send';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { firestore } from './firebase';
import {collection, getDocs,addDoc} from 'firebase/firestore'
import {useRef, useState,useEffect} from 'react'
import { render } from '@testing-library/react';
import {ref,uploadBytes} from "firebase/storage";
import {storage} from "./firebase";
import axios from "axios";
import swal from 'sweetalert';

function Form (props) {

  const baseURL='http://127.0.0.1:5000';
  const path='/upload';
  const [newName,setNewName]=useState("");
  const[fileUpload,setFileUpload]=useState(null);
  const[assignments,setAssignments]=useState([]);
  const assignmentsCollectionRef=collection(firestore,'assignment');
  
  const inputValue = useRef()
  const submitHandler=async()=> {
    if(fileUpload==null) return swal("!","Please Upload the file","error");
    const fileRef=ref(storage,`Teacher/${fileUpload.name}`);
    const metadata = {
      contentType: 'application/pdf'
    };
    uploadBytes(fileRef,fileUpload,metadata);
    await addDoc(assignmentsCollectionRef,{name:newName}).then(()=>{
      swal("Yay","File Upload Successful","success").then(()=>{
        window.location.reload(true);
      })
      
    });
    
    // props.onAddAnnouncement(inputValue.current.value)

  };
  

  // useEffect(()=>{
  //   async function fetchFile(){
  //     const res =await axios.get(`${baseURL}${path}`);
  //   }
  //   fetchFile()
  // },[]);
  
  
    return (
      <div>
        <br />
        <textarea type="text" onChange={(event)=>{setNewName(event.target.value);}} className='textarea' placeholder="Make Your Announcement heree...."  />
  
        <br />
        <br />
        <div class="container">
          <input id="tag"  type="file" onChange={(event)=>{setFileUpload(event.target.files[0]);}} name="upload_btn" class="upload-box" />
   
            <SendIcon className='send' onClick={submitHandler} />
            {/* <button class="btn" onClick={submitHandler}><i class="fa fa-send"></i></button> */}
  
          
        </div>
  
  
      </div>
    );
  
  
}

export default Form
