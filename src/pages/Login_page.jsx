import Phone_number_input from "../components/phone_number_input";
import OTP from "../components/OTP";
import { useState } from "react";
import "../style/login_page.css";

function Login_page({onAuthentication}){
    const [showOTP, setShowOTP] = useState(false);
      const onBack = () => {
       setShowOTP(false);
      };

    return(
       <div className="loginContainer">
        <div className="image">
            <img src="" alt="" />
        </div>
        
        <div className="loginSec">
           {showOTP === true ? (
            <OTP onAuthentication={onAuthentication} onBack={onBack}/>
           ): (
            
            <Phone_number_input onLogin={() => setShowOTP(true)} />
           )}
          </div> 
       </div>
    );
}

export default Login_page;