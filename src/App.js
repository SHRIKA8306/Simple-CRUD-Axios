import 'bootstrap/dist/css/bootstrap.min.css';
import Users from './components/Users';
import Post from './components/Post';
import Todoss from './components/Todoss';
import Database from './components/Database';

function App() {
  return(
    <div>
      <h1>Users List</h1>
      <Users/>
      <h1>Posts List</h1>
      <Post/>
      <h1>Todos List</h1>
      <Todoss/> 
      <h1>Datas List</h1>
      <Database/> 
    </div>

  );
}

export default App;
