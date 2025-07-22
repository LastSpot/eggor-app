import Link from "next/link";

export default function Privacy() {
  return (
    <main className="px-20 flex flex-col gap-4 flex-1 justify-center py-5 max-w-7xl mx-auto mb-10">
      {/* <h1 className="text-2xl font-bold">Privacy Policy</h1> */}
      <p className="text-sm">Effective date: July 22, 2025</p>
      {/* Introduction */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">Introduction</h2>
        <p>
          Welcome to Eggor! This Privacy Policy explains how we collect, use,
          and protect your information when you use our cashback application. We
          are committed to safeguarding your privacy and ensuring a secure
          experience for all our users.
        </p>
      </div>
      {/* Information We Collect */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Information We Collect</h2>
        <p className="mb-2">
          We collect information the following types of information:
        </p>
        <div className="flex flex-col">
          <p className="mb-6">
            Location Data at Check-In: We collect your location data when you
            check in at participating stores to verify your presence and enable
            cashback rewards.
          </p>
          <p className="mb-6">
            Cashback Information: We track your cashback earnings, including the
            amount earned, the store where it was earned, and the date of the
            transaction.
          </p>
          <p className="mb-6">
            Withdrawal Records: We keep records of your cashback withdrawals,
            including the amount withdrawn, the date of the withdrawal, and the
            destination account.
          </p>
          <p className="mb-6">
            Plaid Access Tokens: We use Plaid to securely link your bank account
            for cashback withdrawals. We store access tokens provided by Plaid,
            which allow us to initiate withdrawals. We do not access your full
            bank balances or transaction history.
          </p>
        </div>
      </div>
      {/* How We Use Your Information */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">How We Use Your Information</h2>
        <p className="mb-2">
          We use your information for the following purposes:
        </p>
        <div className="flex flex-col">
          <p className="mb-6">
            To provide and improve our services, including processing cashback
            rewards and withdrawals.
          </p>

          <p className="mb-6">
            To verify your eligibility for cashback rewards.
          </p>
          <p className="mb-6">
            To communicate with you about your account and our services.
          </p>
          <p className="mb-6">
            To comply with legal and regulatory requirements.
          </p>
        </div>
      </div>
      {/* Consent for Plaid Interactions */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Consent for Plaid Interactions</h2>
        <div className="flex flex-col">
          By linking your bank account through Plaid, you consent to our use of
          Plaid to access your account information as necessary to facilitate
          cashback withdrawals. You can revoke this consent at any time by
          unlinking your bank account in the web or mobile app.
        </div>
      </div>
      {/* Data Security */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Data Security</h2>
        <p className="mb-2">
          We do not sell your personal information to third parties. We may
          share your information with service providers who assist us in
          operating our app and providing our services, such as Plaid for bank
          account linking and payment processing. These service providers are
          contractually obligated to protect your information and only use it
          for the purposes we specify.
        </p>
      </div>
      {/* Data Deletion and Account Termination */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">
          Data Deletion and Account Termination
        </h2>
        <p className="mb-2">
          You have the right to request the deletion of your personal
          information and terminate your account at any time. Upon receiving
          your request, we will take steps to delete your information from our
          systems, except where we are required to retain it for legal or
          regulatory purposes.
        </p>
      </div>
      {/* Compliance with Laws */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Compliance with Laws</h2>
        <p className="mb-2">
          We comply with applicable data protection laws, including the General
          Data Protection Regulation (GDPR), and U.S. federal standards. We are
          committed to protecting your privacy rights and ensuring that your
          information is handled in accordance with these laws.
        </p>
      </div>
      {/* Contact Information */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Contact Information</h2>
        <p className="mb-2">
          If you have any questions or concerns about this Privacy Policy,
          please contact us at{" "}
          <Link
            href="mailto:info@ggor.app"
            className="font-semibold hover:underline"
          >
            info@ggor.app
          </Link>
          .
        </p>
      </div>
      {/* Consent */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold">Consent</h2>
        <p className="mb-2">
          By using our app, you consent to the collection, use, and disclosure
          of your information as described in this Privacy Policy. If we make
          any changes to this policy, we will notify you by updating this page.
        </p>
      </div>
    </main>
  );
}
