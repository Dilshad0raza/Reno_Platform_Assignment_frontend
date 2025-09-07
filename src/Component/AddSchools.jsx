import React, {useState} from 'react';
import {Button,Container,Form} from 'react-bootstrap';
import AllMethod from '../Service/AllMethod';
import { useNavigate } from 'react-router-dom';

const AddSchools=()=>{
   const [name, setName]=useState("");
   const [address, setAddress]=useState("");
   const [city, setCity]=useState("");
   const [state, setState]=useState("");
   const [contact, setContact]=useState("");
   const [image, setImage]=useState("");
   const [email_id, setEmail]=useState("");
   const Navigate=useNavigate();
//    const []=useState("");
    const handleSubmit= async(e)=>{
        e.preventDefault();
        const formdata=new FormData();
        formdata.append("name", name);
          formdata.append("address", address);
            formdata.append("city", city);
              formdata.append("state", state);
                formdata.append("contact", contact);
                  formdata.append("image", image);
                    formdata.append("email_id", email_id);

           const res= await AllMethod.CreatePost(formdata);    
           console.log(res.data);
           if(res.data.success){
                alert("add school properly")
           }  else{
                alert("added failed");
           }

           e.target.reset();

           Navigate('/showSchool')

    }

    return (
        <Container className='mt-5'>
            <h2 className='mb-4'>Add_School</h2>

            <Form onSubmit={handleSubmit}>
                <Form.Group className='mb-3' controlId='name'>
                    <Form.Label>School_Name</Form.Label>
                    <Form.Control type="text" placeholder='Enter school name' name='name'
                        onChange={(event)=>setName(event.target.value)}
                    required />
                </Form.Group>

                <Form.Group className='mb-3' controlId='address'>
                    <Form.Label>Address</Form.Label>
                    <Form.Control type="text" placeholder='Enter school address' name='address' 
                    onChange={(event)=>setAddress(event.target.value)}
                    required />
                </Form.Group>

                <Form.Group className='mb-3' controlId='city'>
                    <Form.Label>City</Form.Label>
                    <Form.Control type="text" placeholder='Enter school city' name='city' 
                      onChange={(event)=>setCity(event.target.value)}
                    required />
                </Form.Group>

                <Form.Group className='mb-3' controlId='state'>
                    <Form.Label>State</Form.Label>
                    <Form.Control type="text" placeholder='Enter school state' name='state' 
                      onChange={(event)=>setState(event.target.value)}
                    required />
                </Form.Group>

                <Form.Group className='mb-3' controlId='contact'>
                    <Form.Label>Contact</Form.Label>
                    <Form.Control type="number" placeholder='Enter school contact number' name='contact' 
                        onChange={(event)=>setContact(event.target.value)}
                    required />
                </Form.Group>

                <Form.Group className='mb-3' controlId='image'>
                    <Form.Label>Image</Form.Label>
                    <Form.Control type="file" name='image' onChange={(event)=>setImage(event.target.files[0])} required />
                </Form.Group>

                <Form.Group className='mb-3' controlId='email_id'>
                    <Form.Label>Email Id</Form.Label>
                    <Form.Control type="email" placeholder='Enter school email' name='email_id'
                     onChange={(event)=>setEmail(event.target.value)}
                    required />
                </Form.Group>

                <Button variant='primary' type='submit'>Add Details</Button>
            </Form>
        </Container>
    )
}

export default AddSchools;