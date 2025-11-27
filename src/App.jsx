import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
 import './example/program.css'; 
import Example from './example/program.jsx';
import NavBar from './components/navBar.jsx';
import SAVEDATA from './example/example.jsx';
function App(){
 return (
    <> 
    <NavBar/>
      <Routes>
         
          <Route path="/program" element={<Example />}></Route>
          <Route path="/example" element={<SAVEDATA/>}></Route>
      </Routes>
      </>
  )};
export default App;
