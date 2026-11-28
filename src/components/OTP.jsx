import { useState } from "react";

function OTP({onAuthentication, onBack}) {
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


    
  return (
    <div>
      <h3>Verify your Phone number</h3>
      <p>Enter the 6-digit code sent to your phone.</p>
      <div className="otp-container">
       {Array.from({length:6}).map((_, index) => (
        <input
        key={index}
        inputMode="numeric"
        type="text"
        maxLength={1}
        onChange={(e) => handleSubmission(e, index)}
        value={otp[index]}
        />
       ))}
      </div>

     <button onClick={onBack}>Back</button>
      <button onClick={verifyOTP}>Submit</button>

    </div>
  );
}

export default OTP;
