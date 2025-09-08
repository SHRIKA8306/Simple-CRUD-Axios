import { useEffect, useState } from 'react';
import Button  from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
function Post() {
    const [posts,setPosts]=useState([]);
    const [newuserid,setNewUserId]=useState("");
    const [newtitle,setNewTitle]=useState("");
    const [newbody,setNewBody]=useState("");
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response)=>response.json())
        .then((data)=>setPosts(data))
    },[]
    )
    function addpost(){
      const userid=newuserid.trim();
     const title=newtitle.trim();
     const body=newbody.trim();
     if(userid && title && body)
     {
      fetch('https://jsonplaceholder.typicode.com/posts',
        {
        method:"POST",
        body:JSON.stringify({userid,title,body}),
        headers:{
            "content-Type":"application/json;charset=utf-8"
          }
        }
      )
      .then((response)=>response.json())
      .then(data =>{
        setPosts([...posts,data]);
        alert("Post added successfully");
        setNewUserId("");
         setNewTitle("");
          setNewBody("");
      }
    )
    }
    }
  return (
    <tabel className='table'>
        <thead>
           <tr>
            <th>UserId</th>
            <th>Id</th>
            <th>Title</th>
            <th>Body</th>
            <th>Action</th>
           </tr>
        </thead>
        <tbody>
            {posts.map(
                (p)=>
                <tr key={p.id}>
                <td>{p.userId}</td>
                <td>{p.id}</td>
                <td>{p.title}</td>
                <td>{p.body}</td>
                <td>
            <Button variant='warning'>Edit</Button>&nbsp;&nbsp;
            <Button variant='success'>Delete</Button>
          </td>
            </tr>

            )}
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td><input type='text' placeholder='Enter UserId' value={newuserid} onChange={(e)=>setNewUserId(e.target.value)}/></td>
            <td><input type='text' placeholder='Enter Title' value={newtitle} onChange={(e)=>setNewTitle(e.target.value)}/></td>
            <td><input type='text' placeholder='Enter Body' value={newbody} onChange={(e)=>setNewBody(e.target.value)}/></td>
           <td><Button variant='success' onClick={addpost}>Add Posts</Button></td>
          </tr>
        </tfoot>
    </tabel>
  )
}

export default Post
