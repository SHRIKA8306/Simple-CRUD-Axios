import { useEffect, useState } from 'react';
import Button  from 'react-bootstrap/Button';
function Todoss() {
    const [todos,setTodos]=useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos')
        .then((response)=>response.json())
        .then((data)=>setTodos(data))
    },[]
    )
  return (
    <tabel className='table'>
        <thead>
           <tr>
            <th>UserId</th>
            <th>Id</th>
            <th>Title</th>
            <th>Completed</th>
            <th>Action</th>
           </tr>
        </thead>
        <tbody>
            {todos.map(
                (to)=>
                <tr key={to.id}>
                <td>{to.userId}</td>
                <td>{to.id}</td>
                <td>{to.title}</td>
                <td>{String(to.completed)}</td>
                <td>
            <Button variant='warning'>Edit</Button>&nbsp;&nbsp;
            <Button variant='success'>Delete</Button>
          </td>
            </tr>

            )}
        </tbody>
    </tabel>
  )
}

export default Todoss
