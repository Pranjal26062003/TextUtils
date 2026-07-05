import React, { useState, useEffect } from 'react';

import { 
    BrowserRouter as Router,
    Switch,
    Route,
  } from "react-router-dom";

import './App.css';

import Navbar from './component/Navbar';
import TextForm from './component/TextForm';
import About from './component/About';
import Alert from './component/Alert';

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type
    });

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  useEffect(() => {
    if(mode === "dark") {
      // document.body.style.backgroundColor = "#042743";
       document.body.style.backgroundColor = "#0F172A";
    } else {
      document.body.style.backgroundColor = "white";
    }
  }, [mode]);

  const toggleMode = () => {
    if(mode === "light") {
      setMode("dark");
      showAlert("Dark Mode Enabled", "success");
    } else {
      setMode("light");
      showAlert("Light Mode Enabled", "success");
    }
  }

return (
<>
  <Router>
    <Navbar title="TextUtils" toggleMode={toggleMode} mode={mode} />
    <Alert alert={alert}/>
    <div className="container my-3" >
      <Switch>

        <Route exact path="/">
          <TextForm showAlert={showAlert} heading="TextUtils - Word Counter, Remove Extra Spaces" mode={mode} />
        </Route>

        <Route exact path="/about">
            <About mode={mode}/>
        </Route>

      </Switch>
    </div>
  </Router> 
</>
);
}

export default App;

