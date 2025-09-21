import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ForgetPassEmailOtp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.length === 5) {
      console.log("OTP Verified ✅");
      navigate("/reset-pass"); 
    } else {
      alert("Please enter a valid 5-digit OTP");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#171e24]">
      <div className="shadow-input w-full max-w-md rounded-lg bg-white p-6 md:p-8 dark:bg-black">
        <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
          Verify OTP
        </h2>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          Enter the 5-digit OTP we sent to your email.
        </p>

        <form className="my-6" onSubmit={handleSubmit}>
          <input
            type="text"
            maxLength={5}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full h-10 px-3 rounded-md border border-gray-300 dark:border-gray-700 dark:bg-zinc-900 dark:text-white"
          />

          <button
            type="submit"
            className="mt-4 w-full h-10 rounded-md bg-cyan-600 text-white font-medium hover:bg-cyan-700"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
}
