
import { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import AllMethod from "../Service/AllMethod";
// import { useParams } from "react-router-dom";
const UpdateComponent=()=>{
    const location=useLocation();
    const navigate=useNavigate();
     const { schoolData } = location.state || {};

     console.log(schoolData)


       const[name, setName]=useState(schoolData.name);
       const[address, setAddress]=useState(schoolData.address);
       const[city, setCity]=useState(schoolData.city);
       const[state, setState]=useState(schoolData.state);
       const[contact, setContact]=useState(schoolData.contact);
       const[id]=useState(schoolData._id);
       const[email_id, setEmail]=useState(schoolData.email_id);
       const[selectedFile, setSelectedFile]=useState('');

    //    console.log(id)

const handleSubmit=async(e)=>{
    e.preventDefault();
    const formdata=new FormData();

    formdata.append("id", id);
    formdata.append('name',name);
    formdata.append('address',address);
    formdata.append('city', city);
    formdata.append('state', state);
    formdata.append('contact', contact);
    formdata.append('email_id', email_id);

    if(selectedFile){
        formdata.append('image',selectedFile)
    }
    const res=await AllMethod.UpdatePost(formdata);

    if(res.data.success){
        alert(res.data.msg);
         navigate('/showSchool')
    }else{
        alert(res.data.msg)
    }
    

}
    return(
        <Container  className="mt-4">
            <h2 className="mb-4">Update_School_details</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="name">
                    <Form.Label>School_Name</Form.Label>
                    <Form.Control type="text" placeholder="enter your school name"
                      name="name" value={name} onChange={e=>setName(e.target.value)}
                      required
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Address</Form.Label>
                    <Form.Control type="text" placeholder="enter addresss" name="address"
                    value={address} onChange={e=>setAddress(e.target.value)}
                    required
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>City</Form.Label>
                   <Form.Control type="text" placeholder="enter city name" name="city"
                   value={city} onChange={e=>setCity(e.target.value)}
                   required
                   />
                </Form.Group>

                <Form.Group>
                    <Form.Label>State</Form.Label>
                    <Form.Control type="text" placeholder="enter state name" name="state"
                    value={state} onChange={e=>setState(e.target.value)}
                    required
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Contact</Form.Label>
                    <Form.Control type="number" placeholder="enter your number" name="contact"
                    value={contact} onChange={e=>setContact(e.target.value)}
                     required
                   />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Image</Form.Label>
                    <Form.Control type="file" name="file" onChange={e=>setSelectedFile(e.target.files[0])}
                    />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Email_id</Form.Label>
                     <Form.Control type="email"
                     name="email_id" 
                     value={email_id} onChange={e=>setEmail(e.target.value)}
                     required/>  
                </Form.Group>

                <Button variant="success" type="submit">Submit</Button>
            </Form>
        </Container>
    )

}
export default UpdateComponent;