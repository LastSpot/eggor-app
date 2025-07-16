import Link from "next/link";
import ForgotPasswordForm from "../_components/ForgotPasswordForm";

export default function ForgotPassword() {
  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 py-16 text-foreground">
        <div className="max-w-md mx-auto">
          <ForgotPasswordForm />
          <div className="mt-8 text-center flex flex-col gap-2 items-center justify-center">
            <div className="text-sm text-muted-foreground gap-1">
              Remember your password?{" "}
              <Link
                href="/login"
                className="font-medium text-foreground hover:text-[#D2042D]"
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
