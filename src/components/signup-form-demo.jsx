"use client";
import React, { useState } from "react";
import { Label } from "./UI/label";
import { Input } from "./UI/input";
import { cn } from "../lib/utils";
import { IconBrandGoogle } from "@tabler/icons-react";
import { NavLink } from "react-router-dom";

export default function SignupFormDemo() {
  const [verifyBy, setVerifyBy] = useState("email");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`Verification sent via ${verifyBy}`);
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#171e24] px-4 overflow-hidden">
      <div className="shadow-input w-full max-w-md rounded-none bg-white p-6 md:rounded-2xl md:p-8 dark:bg-black">
        <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
          Welcome to LawyerWala
        </h2>
        <p className="mt-1 mb-4 text-sm text-neutral-600 dark:text-neutral-300">
          Sign up and verify your account via email or phone.
        </p>

        <form className="space-y-3" onSubmit={handleSubmit}>

          <div className="flex flex-col space-y-2 md:flex-row md:space-x-2 md:space-y-0">
            <LabelInputContainer>
              <Label htmlFor="firstname">First name</Label>
              <Input id="firstname" placeholder="Firstname" type="text" />
            </LabelInputContainer>
            <LabelInputContainer>
              <Label htmlFor="lastname">Last name</Label>
              <Input id="lastname" placeholder="Lastname" type="text" />
            </LabelInputContainer>
          </div>

          <LabelInputContainer>
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" placeholder="you@example.com" type="email" />
          </LabelInputContainer>

          <LabelInputContainer>
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" placeholder="+91 98765 43210" type="tel" />
          </LabelInputContainer>

          <LabelInputContainer>
            <Label htmlFor="password">Password</Label>
            <Input id="password" placeholder="••••••••" type="password" />
          </LabelInputContainer>

          <div>
            <Label>Verify via</Label>
            <div className="flex gap-4 mt-1">
              <label className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                <input
                  type="radio"
                  name="verifyBy"
                  value="email"
                  checked={verifyBy === "email"}
                  onChange={(e) => setVerifyBy(e.target.value)}
                />
                Email
              </label>
              <label className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                <input
                  type="radio"
                  name="verifyBy"
                  value="phone"
                  checked={verifyBy === "phone"}
                  onChange={(e) => setVerifyBy(e.target.value)}
                />
                Phone
              </label>
            </div>
          </div>

          <NavLink to="/Otp">
            <button
              type="submit"
              className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-md dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900"
            >
              Sign up &rarr;
              <BottomGradient />
            </button>
          </NavLink>

          <div className="my-4 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />

          <div className="flex flex-col space-y-3">
            <button
              type="button"
              className="group/btn shadow-input relative flex h-10 w-full items-center justify-start space-x-2 rounded-md bg-gray-50 px-4 font-medium text-black dark:bg-zinc-900 dark:shadow-md"
            >
              <IconBrandGoogle className="h-4 w-4 text-neutral-800 dark:text-neutral-300" />
              <span className="text-sm text-neutral-700 dark:text-neutral-300">
                Google
              </span>
              <BottomGradient />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const BottomGradient = () => (
  <>
    <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
    <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
  </>
);

const LabelInputContainer = ({ children, className }) => (
  <div className={cn("flex w-full flex-col space-y-2", className)}>{children}</div>
);
