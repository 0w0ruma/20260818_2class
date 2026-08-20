import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import Homeview from "./views/Homeview";
import Subview from "./views/Subview";
import Subview2 from "./views/Subview2";
import Subview3 from "./views/Subview3";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element = {<Homeview />}/>
        <Route path="/sub_1" element = {<Subview />}/>
        <Route path="/sub_2" element = {<Subview2 />}/>
        <Route path="/sub_3" element = {<Subview3 />}/>   
      </Routes>
    </BrowserRouter>
  );
}

export default App;
