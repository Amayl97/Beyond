import Phone_number_input from "../components/phone_number_input";
import OTP from "../components/OTP";
import { useState } from "react";
import "../style/login_page.css";
// import bgImg from "../assets/img2.jpg"

function Login_page({onAuthentication}){
    const [showOTP, setShowOTP] = useState(false);
     
    return(
       <div className="loginContainer">
        <div className="image">
            {/* <img src={bgImg} alt="" /> */}
        </div>
        
        <div className="loginSec">
           {showOTP === true ? (
            <OTP onAuthentication={onAuthentication}/>
           ): (
            
            <Phone_number_input onLogin={() => setShowOTP(true)} />
           )}
          </div> 
       </div>
    );
}

export default Login_page;