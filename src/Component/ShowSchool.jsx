import {Table, Container, Button} from 'react-bootstrap'
import React, {useState, useEffect} from 'react';
import AllMethod from '../Service/AllMethod';
import { useNavigate } from 'react-router-dom';
// import UpdateComponent from './UpdateComponent';

const ShowSchool=()=>{
     const [Schools, setSchools]=useState([]);
     const navigate=useNavigate();

    //  console.log("this show school: "+Schools)

     const fetchData=async()=>{
        const res= await AllMethod.getPost();
         console.log(res.data.data)
        setSchools(res.data.data)
     }
     useEffect(()=>{
        fetchData();
     },[]);

     const SchoolDelete=async( id, e)=>{
         const res=await AllMethod.deletePost(id);
         if(res.data.success){
            alert(res.data.msg);
            document.getElementById(id).parentElement.parentElement.remove();
        }else{
            alert(res.data.msg);
        }
     }
     

     const handleUpdate=(school)=>{
        //    alert("are you want to changes");
           console.log(school.name)
        
           navigate('/showUpdate', {state: {schoolData:school}} );
     }


    return(
        <Container className='mt-4'>
            <h3 className='mb-3'>Schools Lists</h3>
            {Schools!==undefined && Schools.length>0 &&(
            <Table striped bordered hover responsive>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>School Name</th>
                        <th>Address</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Contact</th>
                        <th>Image</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                   {Schools.map((school, index)=>{
                     return(
                        <tr key={index}>
                        <td>{index+1}</td>
                        <td>{school.name}</td>
                        <td>{school.address}</td>
                        <td>{school.city}</td>
                        <td>{school.state}</td>
                        <td>{school.contact}</td>
                        <td>
                            <img src={`http://localhost:4000/api/schoolImage/${school.image}`} alt='OOPs.......' style={{width:"100px"}}/>
                        </td>
                        <td>{school.email_id}</td>
                        <td>
                            <Button variant='dark'  onClick={()=>handleUpdate(school)}>Edit</Button>
                            <Button variant='danger ms-3'  id={school._id} onClick={(e)=>SchoolDelete(school._id, e)}>Delete</Button>
                        </td>
                    </tr>
                     )
                   })}
                </tbody>


            </Table>)}
        </Container>
    )
}

export default ShowSchool;