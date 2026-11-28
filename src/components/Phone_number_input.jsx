import "../style/login_page.css";
import { useState } from "react";

function Phone_number_input({ onLogin }) {
  const phoneLengths = {
    "+92": 10,
    "+1": 10,
    "+44": 10,
    "+91": 10,
    "+82": 10,
    "+81": 10,
  };

 

  const [countryCode, setCountryCode] = useState("+92");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (phoneNumber.length !== phoneLengths[countryCode]) {
      setPhoneError("Enter a valid number!");
      return;
    }

    onLogin(`${countryCode}${phoneNumber}`);
  };

  const handlePhoneNumber = (e) => {
    const digitOnly = e.target.value.replace(/\D/g, "");
    setPhoneNumber(digitOnly);
    setPhoneError("");
  };

  

  return (
    <form onSubmit={handleSubmit} className="loginForm">
       <h2 className="heading">Login</h2>
      {phoneError && (
        <p className="error">{phoneError}</p>
      )}

      <div className="phoneInp">
        <select
          name="country_code"
          id="country_code"
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
          required
        >
          <option value="+92">🇵🇰 +92</option>
          <option value="+1">🇺🇸 +1</option>
          <option value="+44">🇬🇧 +44</option>
          <option value="+91">🇮🇳 +91</option>
          <option value="+82">🇰🇷 +82</option>
          <option value="+81">🇯🇵 +81</option>
        </select>

        <input
          type="tel"
          name="phoneNumber"
          id="phoneNumber"
          placeholder="3001234567"
          value={phoneNumber}
          maxLength={phoneLengths[countryCode]}
          minLength={phoneLengths[countryCode]}
          onChange={handlePhoneNumber}
          required
        />
      </div>

      <button type="submit" className="loginBtn">Login</button>
    </form>
  );
}

export default Phone_number_input;
