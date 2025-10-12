"use client";

import { SignIn } from "@clerk/nextjs";
import { useSearchParams } from "next/navigation";

const SignInPage = () => {
  const searchParams = useSearchParams();
  const intent = searchParams.get("intent");

  return (
    <div className="flex flex-1 items-center justify-center">
      <SignIn
        signUpUrl="/sign-up"
        forceRedirectUrl={intent ? `/dashboard?intent=${intent}` : "/dashboard"}
      />
    </div>
  );
};
export default SignInPage;
