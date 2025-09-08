import { useEffect, useState } from 'react';
import Button  from 'react-bootstrap/Button';
function Photos() {
 const [photos,setPhotos]=useState([]);
  useEffect( ()=>{
      fetch('https://jsonplaceholder.typicode.com/photos')
      .then((response)=>response.json())
      .then((data)=>setPhotos(data))
    },[]
  )
  return (
    <table className='table'>
      <thead>
        <tr>
          <th>AlbumId</th>
          <th>Id</th>
          <th>Title</th>
          <th>Url</th>
          <th>ThumbnailUrl</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {photos.map(
          (photo)=>
          <tr key={photo.id}>
          <td>{photo.albumId}</td>
          <td>{photo.id}</td>
          <td>{photo.title}</td>
          <td>{photo.url}</td>
          <td>{photo.thumbnailUrl}</td>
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

export default Photos
