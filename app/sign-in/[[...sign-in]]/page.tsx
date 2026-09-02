import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="flex flex-1 flex-col items-center bg-white px-4 py-16">
      <div className="mb-10 max-w-md text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          Sign in to read updates
        </h1>
        <p className="mt-4 text-base leading-7 text-neutral-700">
          Your Faraday Zone account is the launch log. Same posts as the Monday
          email.
        </p>
      </div>
      <SignIn
        path="/sign-in"
        routing="path"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/account"
      />
    </main>
  );
}
