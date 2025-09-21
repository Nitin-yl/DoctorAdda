import React, { useState, useRef } from "react";

const Otp = () => {
  const [otp, setOtp] = useState(new Array(5).fill("")); 
  const inputRefs = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, "");
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); 
    setOtp(newOtp);

    if (index < 4 && value) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");
    console.log("Entered OTP:", enteredOtp);

    if (enteredOtp.length === 5) {
      alert(" OTP Verified Successfully!");
    } else {
      alert(" Please enter full 5-digit OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#171e24]">
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg dark:bg-black">
        <h2 className="text-2xl font-bold text-center text-neutral-800 dark:text-neutral-200">
          Verify Your Account
        </h2>
        <p className="mt-2 text-sm text-center text-neutral-600 dark:text-neutral-400">
          Enter the 5-digit OTP sent to your email/phone
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="flex justify-center space-x-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                value={digit}
                maxLength={1}
                ref={(el) => (inputRefs.current[index] = el)}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-12 h-12 text-center text-lg font-bold border rounded-md border-gray-300 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-md bg-gradient-to-br from-black to-neutral-600 text-white font-medium shadow-lg hover:opacity-90 dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900"
          >
            Verify OTP →
          </button>
        </form>
      </div>
    </div>
  );
};

export default Otp;
