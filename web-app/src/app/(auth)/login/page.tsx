import Link from "next/link";
import LoginForm from "../_components/LoginForm";
import ProviderAuth from "../_components/ProviderAuth";

export default function Login() {
  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 py-16 text-foreground">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Log in to your account</h1>
          </div>

          <LoginForm />
          <ProviderAuth />

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-foreground hover:text-[#E63946]"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
