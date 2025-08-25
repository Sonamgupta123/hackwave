import logo from './logo.svg';
import './App.css';
import Nav from './component/NavComponent/Nav';
import Home from './component/HomeComponent/Home';

import {Route,Routes} from 'react-router-dom';

import Registration from './component/RegistrationComponent/Registration';
import Login from './component/LoginComponent/Login';
import VoiceAssistant from './component/AiComponentB/VoiceAssistant';
import NormalUser from './component/NormalComponent\'/NormalUser';
import Footer from './component/FooterComponent/Footer';

function App() {
  return (
    <>
    <Nav/>
    <Routes>
   <Route path="/" element={<Home/>}></Route>
  
   <Route path="/register" element={<Registration/>}></Route>
   <Route path="/login" element={<Login/>}></Route>
  <Route path="/voice-assistant" element={<VoiceAssistant />} />
  <Route path="/normal-user" element={<NormalUser />} />
    </Routes>
    <Footer/>

   
    </>
  );
}

export default App;
