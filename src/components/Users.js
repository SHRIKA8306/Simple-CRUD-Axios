import Button  from 'react-bootstrap/Button';
import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Users() {
  //create a state
  const [users,setUsers]=useState([]);
  //to add new data 
  const[newName,setNewName]=useState("");
  const[newEmail,setNewEmail]=useState("");
  const[newWebsite,setNewWebsite]=useState("");
  // const[newCity,setNewCity]=useState("");
  // const[newStreet,setNewStreet]=useState("");
  //to edit
  const[editingId,setEditingId]=useState(null);
  useEffect( ()=>{
      fetch('https://jsonplaceholder.typicode.com/users')
      .then((res)=>res.json())
      .then((data)=>setUsers(data))
    },[]
  )
  function addUser(){
     const name=newName.trim();
     const email=newEmail.trim();
     const website=newWebsite.trim();
    //  const city=newCity.trim();
    //  const street=newStreet.trim();
     if(name && email && website )//&&city)
     {
      // every request should have this method,body,headers
      fetch('https://jsonplaceholder.typicode.com/users',
        {
          method:"POST",
          body:JSON.stringify({name,email,website}),//address:{city,street}}),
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
         setNewEmail("");
          setNewWebsite("");
        //   setNewCity("");
        //  setNewStreet(""); //" "-empty it again
      }
    )
     }
  }
  //fill form values of edit id
  function startEdit(user){
    setEditingId(user.id);
    setNewName(user.name||"");
    setNewEmail(user.email||"");
    setNewWebsite(user.website||"");
  }
  //update(PUT)
  function updateUser(){
     const name=newName.trim();
     const email=newEmail.trim();
     const website=newWebsite.trim();
     if(!editingId||!name||!email||!website)
       return;
    fetch(`https://jsonplaceholder.typicode.com/users/${editingId}`,
      {
      method:"PUT",
      headers:{"content-Type":"application/json;charset=utf-8"},
      body:JSON.stringify({name,email,website})
     })
     .then((response)=>response.json())
     .then((updated)=>{
        setUsers((prev)=>
          prev.map((u)=>
            u.id===editingId?
            {...u,name,email,website} //...u->name,email,website put these values in new array (u)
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
     setNewEmail("");
     setNewWebsite("");
  }
  //Delete Function
  function deleteUser(id){
      if(!window.confirm("Do you want to delete?")) return;
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`,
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
          <th>Email</th>
          <th>Website</th>
          {/* <th>Address</th> */}
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map(
          (user)=>
          <tr key={user.id}>
          <td>{user.id}</td>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>{user.website}</td>
          {/* <td>{user.address.city},{user.address.street}</td> */}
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
          <td><input type='email' placeholder='Enter Email' value={newEmail} onChange={(e)=>setNewEmail(e.target.value)}/></td>
          <td><input type='text' placeholder='Enter Website' value={newWebsite} onChange={(e)=>setNewWebsite(e.target.value)}/></td>
          <td>{editingId?
          ( 
          <><Button variant='primary' onClick={updateUser}>Update User</Button>
          <Button variant='danger' onClick={cancelEdit}>cancel</Button></>
          ):(
          <Button variant='success' onClick={addUser}>Add User</Button>
          )}</td>
          {/* <td><input type='text' placeholder='Enter city' value={newCity} onChange={(e)=>setNewCity(e.target.value)} />
          <input type='text' placeholder='Enter street' value={newStreet}  onChange={(e)=>setNewStreet(e.target.value)}/></td> */}
          {/* <td><Button variant='success' onClick={addUser}>Add User</Button></td> */}
        </tr>
      </tfoot>
    </table>
    
  );
}

export default Users;
