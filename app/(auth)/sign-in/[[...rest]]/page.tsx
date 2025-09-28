"use client";

import { SignIn } from "@clerk/nextjs";

const SignInPage = () => {
  return (
    <div className="flex flex-1 items-center justify-center">
      <SignIn signUpUrl="/sign-up" forceRedirectUrl={"/dashboard"} />
    </div>
  );
};
export default SignInPage;
