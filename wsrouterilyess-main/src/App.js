import { useState } from 'react';
import './App.css';
import ListStudents from './Components/ListStudents';
import NavStudent from './Components/NavStudent';
import { Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import Contact from './Components/Contact';
import Profil from './Components/Profil';

function App() {

  const [students, setStudents] = useState(
    [
      {name : "Ilyess", age : 24, city : "Tunis", id : Math.random()},
      {name : "Abdo", age : 22, city : "France", id : Math.random()},
      {name : "Amen", age : 17, city : "Aouina", id : Math.random()},
      {name : "Zak", age : 18, city : "Ain Zaghouen", id : Math.random()},
      {name : "Ahmed", age : 15, city : "RafRaf", id : Math.random()}
    ]
  )

  return (
    <div>
      {/* <ListStudents students={students}/> */}

      <NavStudent/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/zakaria' element={<ListStudents students={students}/> }/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/Profil/:id' element={<Profil students={students}/>}/>
      </Routes>
    </div>
  );
}

export default App;
