import React from 'react'
import './score.css'
import Video from '../assets/score5.mp4'
import { getFirestore,doc,onSnapshot} from "firebase/firestore"
import {useState} from "react";
// import {firestore} from './firebase';
import './teacher.css'
import swal from 'sweetalert';

function Score ()  {
  const [showResults,setShowResults]=useState(false)
  function onClick(){ setShowResults(true); }
  const [inputName,setInputName]=useState("");
  const [student , setStudent] = useState({});
  const db=getFirestore()
  // const docRef=collection(firestore,'Students')
  //const docRef=doc(db,'Students',inputName)
  const getScore=()=>{
    
    if (inputName===""){
      swal("!","Input Field is empty","error");
    }
    else{
      const docRef=doc(db,'Students',inputName)
    // getDoc(docRef)
    // .then((doc)=>{
    //   console.log(doc.data(),doc.id)
    // })
    setShowResults(true)
    onSnapshot(docRef,(doc)=>{
      if(doc.data()==null){
        swal("Oops","Enter proper USN","error").then(()=>{
          window.location.reload(true);
        })
      }
      else{
        console.log(doc.data())
        setStudent(doc.data())
      }
      
      
      
    })
    // const getStudent=async()=>{
    //   const data=await getDoc(docRef)
    //   setStudent(data.docs.map((doc)=>({...doc.data(),})))
    // }; getStudent();
    }
    
  }
  
  
  

  return (
    <div  style={{ 
      // background:"linear-gradient(90deg, rgba(57,37,31,1) 0%, rgba(85,84,84,1) 39%, rgba(27,27,27,1) 82%)",
      // // backgroundColor:"#3b393a",
      // width:"100%",height:"100vh"
      
       }}>
         <div className='vid_score'>
        <video autoPlay loop muted id='video'>
                <source src={Video} type='video/mp4' />
            </video>
        </div>
    <div className='score_page'>
        <h2 className='score_title'>View Your Scores here</h2>
        <label className='name'>Enter Your USN: </label>
        <input type="text" onChange={(event)=>{setInputName(event.target.value);}} /><br/><br/>
         <button onClick={()=>{getScore();onClick()}} className='score_button'>Get Score</button>
         <br/>
         <br></br>

         {/* <Fetch student={student}/> */}
         {/* <p>{student.Total}</p> */}
         { showResults &&
         <div > 
         
          
           <table class='center' id="table"   >
           <tr>
            <td colspan="3"><i>{student.Name}</i></td>
            
            </tr>
            <tr>
            <td>Questions</td>
            <td>Max marks</td>
            <td>Marks</td>
            {/* <td>Similarity ratio</td> */}
            </tr>
            <tr>
            <td>Question 1</td>
            <td>10</td>
            <td placeholder='not attempted'>{student.Question1}</td>
            {/* <td>{student.Similarity1}</td> */}
            </tr>
            <tr>
            <td>Question 2</td>
            <td>10</td>
            <td>{student.Question2}</td>
            {/* <td>{student.Similarity2}</td> */}
            </tr>
            <tr>
            <td>Question 3</td>
            <td>10</td>
            <td>{student.Question3}</td>
            {/* <td>{student.Similarity3}</td> */}
            </tr>
            <tr>
            <td>Question 4</td>
            <td>10</td>
            <td>{student.Question4}</td>
            {/* <td>{student.Similarity4}</td> */}
            </tr>
            <tr>
            <td>Question 5</td>
            <td>10</td>
            <td>{student.Question5}</td>
            {/* <td>{student.Similarity5}</td> */}
            </tr>
            <tr>
              <td>Total:</td>
            <td colspan="2">{student.Total}/50</td>
            
            </tr>

           </table>
           <br></br>
         
         </div>}
         
    </div>
        
    </div>
  )
}

export default Score