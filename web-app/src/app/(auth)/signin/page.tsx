import Link from "next/link";
import SigninForm from "../_components/SigninForm";
import ProviderAuth from "../_components/ProviderAuth";

export default function SignIn() {
  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 py-16 text-foreground">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>
            <p className="text-muted-foreground text-lg">
              Sign in to your account
            </p>
          </div>

          <SigninForm />
          <ProviderAuth />

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-medium text-foreground hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
