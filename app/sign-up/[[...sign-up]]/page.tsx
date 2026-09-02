import { SignUp } from "@clerk/nextjs";
import { shipPromise } from "@/lib/legal";

export default function SignUpPage() {
  return (
    <main className="flex flex-1 flex-col items-center bg-white px-4 py-16">
      <div className="mb-10 max-w-md text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          Create an account to read updates
        </h1>
        <p className="mt-4 text-base leading-7 text-neutral-700">
          Sign up, then open Updates. Faraday Zone posts as this launch moves
          and emails the latest every Monday. Estimated delivery{" "}
          {shipPromise.headline}.
        </p>
      </div>
      <SignUp
        path="/sign-up"
        routing="path"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/account"
      />
    </main>
  );
}
