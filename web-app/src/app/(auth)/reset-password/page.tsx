import ResetPasswordForm from "../_components/ResetPasswordForm";

export default function ResetPassword() {
  return (
    <div className="min-h-screen bg-background">
      <div className="px-6 py-16 text-foreground">
        <div className="max-w-md mx-auto">
          <ResetPasswordForm />
        </div>
      </div>
    </div>
  );
}
