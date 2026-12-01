import { useState } from "react";
import "../style/login_page.css";

function OTP({onAuthentication}) {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
   
    
  const handleSubmission = (e, index) => {
    const value = e.target.value;
    const updateOtp = [...otp];
    updateOtp[index] = value;
    setOtp(updateOtp);
  }

  const verifyOTP = () => {
    const fullOtp = otp.join("");
    // console.log(fullOtp);
    if(fullOtp === "123456"){
        onAuthentication();
    }else{
        alert("Incorrect OTP. Please try again.")
    }
  }

  const resendOTP = () => {
    alert("New OTP sent!")
  }

    
  return (
    <div className="otpContainer">
      <h3 className="heading">Verify your Phone number</h3>
      <p className="para">Enter the 6-digit code sent to your phone.</p>
      <div className="otpInp">
       {Array.from({length:6}).map((_, index) => (
        <input
        key={index}
        inputMode="numeric"
        type="text"
        maxLength={1}
        onChange={(e) => handleSubmission(e, index)}
        value={otp[index]}
        id="inpBoxOtp"
        />
       ))}

      </div>
     <div className="btnsContainer">
       <button onClick={resendOTP} className="btn" id="backBtn">Resend OTP</button>
       <button onClick={verifyOTP} className="btn" id="submitBtn">Submit</button>
     </div>
     

    </div>
  );
}

export default OTP;
