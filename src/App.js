
import './App.css';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import Textform from './components/TextForm';
import React, { useState } from 'react'
function App() {

  const [mode,setMode] = useState("light");
  const [alert,setAlert] = useState(null);
  
  const  showAlert = (message, type)=> {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
        setAlert(null)
    }, 1000);
  }

  const togglemode = ()=>{
    if(mode === "light"){
      setMode("dark")
      document.body.style.backgroundColor= "#042743"
      showAlert("Dark mode Enabled", "success")
    }
    else {
      setMode("light")
      document.body.style.backgroundColor= "#f3e7e748"
      showAlert("Light mode Enabled", "success")

    }
  } 
  return (
  <>

    <Navbar title = "TEXTUTILS" mode={mode} togglemode={togglemode}/> 
    <Alert alert={alert}/>
    <div className="container" >
    <Textform  showAlert = {showAlert} texta = "Enter Your Text to analyze"  mode={mode}  />
    </div>
    </>
  );
}

export default App;
