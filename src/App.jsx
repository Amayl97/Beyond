import Login_page from "./pages/Login_page";
import Home from "./pages/Home";
import { useState } from "react";

function App(){
   const [isAuthenticated, setAuthentication] = useState(false);

    return(
       isAuthenticated ? (
       <Home />
    ) : (
      <Login_page onAuthentication={() => setAuthentication(true)} />
       ) 
    );
}

export default App;