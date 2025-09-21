import { Label } from "../components/UI/label";
import { Input } from "../components/UI/input";
import { cn } from "../lib/utils";
import { useNavigate } from "react-router-dom";

export default function ForgetPassEmail() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reset password email sent ✅");
    navigate("/forget-otp"); 
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#171e24]">
      <div className="shadow-input w-full max-w-md rounded-lg bg-white p-6 md:p-8 dark:bg-black">
        <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
          Forgot Password
        </h2>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          Enter your email to receive an OTP for resetting your password.
        </p>

        <form className="my-6" onSubmit={handleSubmit}>
          <LabelInputContainer className="mb-4">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" placeholder="you@example.com" type="email" />
          </LabelInputContainer>

          <button
            type="submit"
            className="w-full h-10 rounded-md bg-cyan-600 text-white font-medium hover:bg-cyan-700"
          >
            Send OTP
          </button>
        </form>
      </div>
    </div>
  );
}

const LabelInputContainer = ({ children, className }) => (
  <div className={cn("flex w-full flex-col space-y-2", className)}>
    {children}
  </div>
);
