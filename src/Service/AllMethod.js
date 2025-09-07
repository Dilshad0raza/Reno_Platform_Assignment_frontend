import axios from "axios";

class School{
    CreatePost(formData){
        const url="http://localhost:4000/api/create-post";
        
        const config={
            headers:{
                'Content-Type':'multipart/form-data'
            }
        }
        return axios.post(url, formData, config);
    }

    getPost(){
        const url="http://localhost:4000/api/get-posts";
        return axios.get(url);
    }

    deletePost(id){
        const url="http://localhost:4000/api/delete-post/"+id;
        return axios.get(url);
    }

     UpdatePost(formData){
        const url="http://localhost:4000/api/update-post";
        
        const config={
            headers:{
                'Content-Type':'multipart/form-data'
            }
        }
        return axios.post(url, formData, config);
    }
}

export default new School();