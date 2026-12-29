import { useState } from 'react'
import{BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './clothes/Home';
import Nav from './clothes/Nav';
import Men from './clothes/Men';
import Women from './clothes/Women';
import Kids from './clothes/Kids';
import Footwear from './clothes/Footwear';
import Fresh from './clothes/Fresh';
import Footer from './clothes/Footer';
import Cart from './clothes/Cart';
import Register from './Register';
import Login from './Login';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  const [count, setCount] = useState(0)

  return (
  
    <BrowserRouter>
    <Nav/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/men' element={<Men/>}/>
    <Route path='/women' element={<Women/>}/>
    <Route path='/kids' element={<Kids/>}/>
    <Route path='/footwear' element={<Footwear/>}/>
    <Route path='/fresh' element={<Fresh/>}/>
    <Route path='/cart' element={<Cart/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route path='/login' element={<Login/>}/>
   </Routes>
<Footer/>
    </BrowserRouter>
   
  )
}

export default App
