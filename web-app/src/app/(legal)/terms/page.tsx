export default function Terms() {
  return (
    <main className="px-20 flex flex-col gap-4 flex-1 justify-center py-5 max-w-7xl mx-auto mb-10">
      {/* <h1 className="text-2xl font-bold">Terms of Service</h1> */}
      <p className="text-sm">Effective date: July 22, 2025</p>
      {/* Introduction */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">Introduction</h2>
        <p>
          Welcome to Eggor! These Terms and Conditions govern your use of the
          Eggor cashback application (the &quot;App&quot;) and its services. By
          using the App, you agree to these terms. If you do not agree, please
          do not use the App.
        </p>
      </div>
      {/* Eligibility */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">Eligibility</h2>
        <p>
          You must have a valid United States bank account to use Eggor and is
          the owner or authorized user of the bank account. By using the App,
          you represent and warrant that you meet these requirements.
        </p>
      </div>
      {/* How Eggor Works */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">How Eggor Works</h2>
        <p>
          Eggor allows users to earn cashback by checking in at participating
          restaurants through the App and paying for their meals with a linked
          bank account via Plaid. Cashback is earned on eligible transactions
          and will appear in your Eggor balance within 2-3 business days,
          subject to successful check-in and transaction verification.
        </p>
      </div>
      {/* Plaid Authorization */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">Plaid Authorization</h2>
        <p>
          To use Eggor, you must authorize Plaid to access your transaction data
          from your linked bank account. This authorization is necessary for
          Eggor to verify your purchases and award cashback. You agree to comply
          with Plaid&apos;s terms and conditions.
        </p>
      </div>
      {/* User Responsibilities */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">User Responsibilities</h2>
        <p>
          You are responsible for maintaining the security of your Eggor account
          and linked bank account. Notify us immediately of any unauthorized
          access or suspected security breaches. You are also responsible for
          ensuring that your check-ins are accurate and that you pay for your
          meals with the linked bank account.
        </p>
      </div>
      {/* Limitations of Liability */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">Limitations of Liability</h2>
        <p>
          Eggor is not liable for any issues arising from your experience at
          participating restaurants, delays in cashback processing due to
          banking systems, or outages or disruptions of Plaid&apos;s services.
          We provide the App and its services on an &quot;as is&quot; basis and
          disclaim all warranties, express or implied.
        </p>
        <p>
          To the fullest extent permitted by law, Eggor&apos;s liability for any
          claims arising out of or related to these Terms and Conditions or your
          use of the App is limited to the amount of cashback you have earned
          through the App. In no event will Eggor be liable for any indirect,
          incidental, special, consequential, or punitive damages.
        </p>
      </div>
      {/* Changes to Terms and Account Suspension */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">
          Changes to Terms and Account Suspension
        </h2>
        <p>
          Eggor reserves the right to modify these Terms and Conditions at any
          time. We will notify you of significant changes. Your continued use of
          the App after such changes constitutes your acceptance of the new
          terms. Eggor also reserves the right to suspend or terminate your
          account for misuse of the App, fraudulent activity, or violation of
          these terms.
        </p>
      </div>
      {/* Dispute Resolution */}
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">Dispute Resolution</h2>
        <p>
          Any disputes arising from these Terms and Conditions or your use of
          Eggor will be resolved through binding arbitration in accordance with
          the rules of the American Arbitration Association. The arbitration
          will take place in Boston, Massachusetts, and the laws of
          Massachusetts will govern these terms.
        </p>
      </div>
    </main>
  );
}
