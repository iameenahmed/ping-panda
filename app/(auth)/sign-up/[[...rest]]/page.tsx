"use client";

import { SignUp } from "@clerk/nextjs";

const SignInPage = () => {
  return (
    <div className="flex flex-1 items-center justify-center">
      <SignUp signInUrl="/sign-in" forceRedirectUrl={"/welcome"} />
    </div>
  );
};
export default SignInPage;
