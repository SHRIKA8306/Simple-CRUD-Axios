import { useEffect, useState } from 'react';
import Button  from 'react-bootstrap/Button';
function Comments() {
const [comments,setcomments]=useState([]);
  useEffect( ()=>{
      fetch('https://jsonplaceholder.typicode.com/comments')
      .then((response)=>response.json())
      .then((data)=>setcomments(data))
    },[]
  )
  return (
    <table className='table'>
      <thead>
        <tr>
          <th>PostId</th>
          <th>Id</th>
          <th>Email</th>
          <th>Body</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {comments.map(
          (c)=>
          <tr key={c.id}>
          <td>{c.postId}</td>
          <td>{c.id}</td>
          <td>{c.email}</td>
          <td>{c.body}</td>
          <td>
            <Button variant='warning'>Edit</Button>&nbsp;&nbsp;
            <Button variant='success'>Delete</Button>
          </td>
        </tr>
           )
        }
      </tbody>
    </table>
    
  );

}

export default Comments
