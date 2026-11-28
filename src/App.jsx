import Login_page from "./pages/Login_page";
import Home from "./pages/Home";
import { useState } from "react";

function App(){
//    const [isAuthenticated, setAuthentication] = useState(
//   localStorage.getItem("isAuthenticated") === "true"
//    );
 const [isAuthenticated, setAuthentication] = useState(false)

   function handleAuthentication() {
  // localStorage.setItem("isAuthenticated", "true");
  setAuthentication(true);
}

    return(
       isAuthenticated ? (
       <Home />
    ) : (
      <Login_page  onAuthentication={handleAuthentication}/>
       ) 
    );
}

export default App;