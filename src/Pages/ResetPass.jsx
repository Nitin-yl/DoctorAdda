import  { useState } from "react";

export default function ResetPass() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === confirm) {
      console.log("Password reset successful ");
      alert("Your password has been reset successfully!");
    } else {
      alert("Passwords do not match ");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#171e24]">
      <div className="shadow-input w-full max-w-md rounded-lg bg-white p-6 md:p-8 dark:bg-black">
        <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
          Reset Password
        </h2>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          Enter your new password below.
        </p>

        <form className="my-6" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 dark:text-neutral-300">
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-10 px-3 rounded-md border border-gray-300 dark:border-gray-700 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 dark:text-neutral-300">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
              className="w-full h-10 px-3 rounded-md border border-gray-300 dark:border-gray-700 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full h-10 rounded-md bg-cyan-600 text-white font-medium hover:bg-cyan-700"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}
