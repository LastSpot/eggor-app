import Link from "next/link";
import ProviderAuth from "../_components/ProviderAuth";
import RegisterForm from "../_components/RegisterForm";

export default function Register() {
  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 py-16 text-foreground">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Create an account</h1>
          </div>

          <RegisterForm />
          <ProviderAuth />

          <div className="mt-8 text-center flex flex-col gap-2 items-center justify-center">
            <div className="text-sm text-muted-foreground gap-1">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-foreground hover:text-[#E63946]"
              >
                Log in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
