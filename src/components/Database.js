import Button  from 'react-bootstrap/Button';
import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Database() {
  //create a state
  const [users,setUsers]=useState([]);
  //to add new data 
  const[newName,setNewName]=useState("");
  const[newAge,setNewAge]=useState("");
  const[newCity,setNewCity]=useState("");

  //to edit
  const[editingId,setEditingId]=useState(null);
  useEffect( ()=>{
      fetch('http://localhost:3001/users')
      .then((res)=>res.json())
      .then((data)=>setUsers(data))
    },[]
  )
  function addUser(){
     const name=newName.trim();
     const age=newAge.trim();
     const city=newCity.trim();
     if(name && age && city )
     {
      // every request should have this method,body,headers
      fetch('http://localhost:3001/users',
        {
          method:"POST",
          body:JSON.stringify({name,age,city}),//address:{city,street}}),
          headers:{
            "content-Type":"application/json;charset=utf-8"
          }
        }
      )
      .then((response)=>response.json())
      .then(data =>{
        setUsers([...users,data]);
        alert("User added successfully");
        setNewName("");
         setNewAge("");
          setNewCity("");
      }
    )
     }
  }
  //fill form values of edit id
  function startEdit(user){
    setEditingId(user.id);
    setNewName(user.name||"");
    setNewAge(user.age||"");
    setNewCity(user.city||"");
  }
  //update(PUT)
  function updateUser(){
     const name=newName.trim();
     const city=newCity.trim();
     const age=newAge.trim();
     if(!editingId||!name||!age||!city)
       return;
    fetch(`http://localhost:3001/users/${editingId}`,
      {
      method:"PUT",
      headers:{"content-Type":"application/json;charset=utf-8"},
      body:JSON.stringify({name,age,city})
     })
     .then((response)=>response.json())
     .then((updated)=>{
        setUsers((prev)=>
          prev.map((u)=>
            u.id===editingId?
            {...u,name,age,city} //...u->name,email,website put these values in new array (u)
            :u));
        alert("user updated successfully!");
        cancelEdit();
     }
    )
    .catch(()=>alert("Update Failed"));
  }
  //cancel edit mode
  function cancelEdit(){
     setEditingId(null);
     setNewName("");
     setNewAge("");
     setNewCity("");
  }
  function deleteUser(id){
      if(!window.confirm("Do you want to delete?")) return;
      fetch(`http://localhost:3001/users/${id}`,
      {
        method:"DELETE"
      })
      .then(()=>{
        setUsers((prev)=>prev.filter((u)=>u.id!==id));
        alert("User Deleted Successfully!")
      }).catch(()=>alert("User Deleted Failed!"))
  }
  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>City</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map(
          (user)=>
          <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.name}</td>
          <td>{user.age}</td>
          <td>{user.city}</td>
          <td>
            <Button variant='warning' onClick={()=> startEdit(user)}>Edit</Button>&nbsp;&nbsp;
            <Button variant='success' onClick={()=>deleteUser(user.id)}>Delete</Button>
          </td>
        </tr>
           )
        }
      </tbody>
      <tfoot>
        <tr>
          <td></td>
          <td><input type='text' placeholder='Enter Name' value={newName} onChange={(e)=>setNewName(e.target.value)}/></td>
          <td><input type='number' placeholder='Enter Age' value={newAge} onChange={(e)=>setNewAge(e.target.value)}/></td>
          <td><input type='text' placeholder='Enter City' value={newCity} onChange={(e)=>setNewCity(e.target.value)}/></td>
          <td>{editingId?
          ( 
          <><Button variant='primary' onClick={updateUser}>Update User</Button>
          <Button variant='danger' onClick={cancelEdit}>cancel</Button></>
          ):(
          <Button variant='success' onClick={addUser}>Add User</Button>
          )}</td>
        </tr>
      </tfoot>
    </table>
    
  );
}

export default Database;
