import Link from 'next/link';

export default function Privacy() {
	return (
		<main className='font-poppins mx-auto mb-10 flex max-w-7xl flex-1 flex-col justify-center gap-4 px-20 py-5'>
			<h1 className='text-2xl font-bold'>Privacy Policy</h1>
			<p className='text-sm'>Effective date: September 28, 2025</p>
			{/* Introduction */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Introduction</h2>
				<p>
					This Privacy Policy explains how Eggor collects, uses, discloses, and protects
					your information when you use our cashback application and related services (the
					&quot;Services&quot;). We are committed to safeguarding your privacy and
					providing a secure experience for all users.
				</p>
				<p>
					Our Services are intended primarily for users in the Boston, Massachusetts area,
					but are available to users located within the United States. If you are outside
					the United States, do not use the Services.
				</p>
			</div>
			{/* Categories of Information We Collect */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Categories of Information We Collect</h2>
				<p className='mb-2'>
					We collect the following categories of personal information from the sources
					described below:
				</p>
				<div className='flex flex-col'>
					<p className='mb-6'>
						Identifiers: name, email address, account identifiers (e.g., Eggor account
						ID), and identifiers assigned by our providers (e.g., Stripe account ID).
					</p>
					<p className='mb-6'>
						Check-In Location Data: geolocation at the time of check-in to verify your
						presence at participating locations and enable rewards.
					</p>
					<p className='mb-6'>
						Cashback and Transaction Metadata: information about qualifying transactions
						(e.g., merchant name, location, date, amount, and masked identifiers) used
						to confirm eligibility for rewards. We obtain this via Plaid from your
						linked bank accounts with your authorization. We do not collect your full
						account numbers or complete transaction history beyond what is needed to
						confirm rewards.
					</p>
					<p className='mb-6'>
						Access Tokens and Connection Status: we store Plaid access tokens and
						related connection metadata to maintain your linked account and access
						rights. We do not store your banking credentials.
					</p>
					<p className='mb-6'>
						Payout Information: limited information necessary to process reward
						withdrawals via Stripe Connect (e.g., your Stripe-connected account
						identifier and payout status). We do not store your full bank account or
						card numbers for payouts.
					</p>
					<p className='mb-6'>
						Device/Usage Information: IP address, device type, and basic usage data used
						for security, fraud prevention, and service improvement.
					</p>
				</div>
			</div>
			{/* Sources of Information */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Sources of Information</h2>
				<p className='mb-2'>We collect information from:</p>
				<div className='flex flex-col'>
					<p className='mb-6'>
						You, when you create an account, check in, or request payouts.
					</p>
					<p className='mb-6'>Your device and browser, for security and analytics.</p>
					<p className='mb-6'>
						Plaid, when you link a bank account and authorize access.
					</p>
					<p className='mb-6'>Stripe, when you connect an account to receive payouts.</p>
				</div>
			</div>
			{/* How We Use Information */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>How We Use Information</h2>
				<div className='flex flex-col'>
					<p className='mb-6'>Provide, operate, and improve the Services.</p>
					<p className='mb-6'>
						Verify eligibility for cashback and process reward payouts.
					</p>
					<p className='mb-6'>Detect, investigate, and prevent fraud and misuse.</p>
					<p className='mb-6'>Comply with legal, regulatory, and audit requirements.</p>
				</div>
			</div>
			{/* Plaid Disclosure */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Plaid</h2>
				<p className='mb-2'>
					We use Plaid to securely connect your bank accounts and to access transaction
					metadata needed to confirm qualifying purchases. With your authorization, Plaid
					provides us access tokens so we can retrieve only the information necessary to
					validate eligibility for rewards. We do not receive your banking credentials
					from Plaid. We store Plaid access tokens and connection status to maintain your
					linked account; credentials are never visible to us.
				</p>
				<p className='mb-2'>
					We do not share your bank account numbers, routing numbers, or complete
					transaction history with merchants. We may share limited confirmation that a
					specific transaction occurred at a participating location to validate a
					check-in.
				</p>
				<p>
					For more information about Plaid’s data practices, please see{' '}
					<Link
						href='https://plaid.com/legal/'
						className='font-semibold hover:underline'
					>
						Plaid Legal
					</Link>
					.
				</p>
			</div>
			{/* Stripe Disclosure */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Stripe Connect Payouts</h2>
				<p className='mb-2'>
					We use Stripe Connect to send reward withdrawals to you. Stripe processes
					payouts and stores any bank details needed for those payouts. We do not store
					your full bank or card numbers for payouts. For details, see{' '}
					<Link
						href='https://stripe.com/legal/connect-account'
						className='font-semibold hover:underline'
					>
						Stripe Connect Account Terms
					</Link>
					.
				</p>
				<p>
					We do not have authority to debit your bank account. You can disconnect payout
					methods at any time through the app or your Stripe account settings.
				</p>
			</div>
			{/* Sharing and Disclosure */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Sharing and Disclosure</h2>
				<p className='mb-2'>
					We do not sell or share your personal information for cross-context behavioral
					advertising. We disclose information to service providers (e.g., Plaid, Stripe,
					cloud hosting, fraud prevention) under contracts requiring them to protect your
					data and use it only for our specified purposes. We may share limited
					transaction confirmation with a participating merchant solely to validate an
					associated check-in. We do not share your banking credentials or full account
					numbers with merchants.
				</p>
			</div>
			{/* Retention */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Retention</h2>
				<p className='mb-2'>
					We retain Plaid access tokens and minimal connection metadata while your account
					is active to maintain your linked status. We retain transaction metadata and
					payout records only as long as necessary for rewards, accounting, fraud
					detection, and legal requirements. When you close your account or request
					deletion, we delete or de-identify information unless retention is required by
					law (e.g., tax, audit).
				</p>
			</div>
			{/* Security */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Security</h2>
				<p className='mb-2'>
					We use administrative, technical, and physical safeguards to protect your
					information, including encryption in transit and at rest where appropriate,
					least-privilege access controls, and monitoring. Banking credentials are not
					stored by Eggor. Access tokens and other secrets are stored securely.
				</p>
			</div>
			{/* Your Privacy Rights (California and U.S.) */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Your Privacy Rights</h2>
				<p className='mb-2'>
					Depending on where you live, you may have rights regarding your personal
					information. If you are a California resident, you have the following rights
					under the California Consumer Privacy Act (CCPA), as amended by the CPRA:
				</p>
				<div className='flex flex-col'>
					<p className='mb-6'>
						Right to Know/Access: request the categories and specific pieces of personal
						information we have collected about you, the sources, purposes, and
						categories of third parties to whom we disclose it.
					</p>
					<p className='mb-6'>
						Right to Delete: request deletion of personal information, subject to legal
						exceptions.
					</p>
					<p className='mb-6'>
						Right to Correct: request correction of inaccurate personal information.
					</p>
					<p className='mb-6'>
						Right to Opt Out of Sale/Sharing: we do not sell or share your personal
						information for cross-context behavioral advertising. If our practices
						change, we will provide a mechanism to opt out.
					</p>
					<p className='mb-6'>
						Right to Limit Use of Sensitive Personal Information: we do not use
						sensitive personal information for purposes requiring a right to limit
						beyond providing the Services.
					</p>
					<p className='mb-6'>
						Non-Discrimination: we will not discriminate against you for exercising your
						rights.
					</p>
				</div>
				<p>
					To exercise your rights, contact us at{' '}
					<Link
						href='mailto:privacy@ggor.app'
						className='font-semibold hover:underline'
					>
						privacy@ggor.app
					</Link>
					. We will verify your request and respond as required by law. You may authorize
					someone to submit a request on your behalf subject to verification.
				</p>
			</div>
			{/* Children */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Children</h2>
				<p className='mb-2'>
					Our Services are not directed to individuals under 18. We do not knowingly
					collect personal information from children. If you believe a child has provided
					us with personal information, contact us to request deletion.
				</p>
			</div>
			{/* Changes to this Policy */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Changes to this Policy</h2>
				<p className='mb-2'>
					We may update this Privacy Policy from time to time. We will post the updated
					version on this page with a new effective date. If changes materially affect
					your rights, we will provide additional notice as required by law.
				</p>
			</div>
			{/* Contact Information */}
			<div className='flex flex-col gap-4'>
				<h2 className='text-lg font-bold'>Contact</h2>
				<p className='mb-2'>
					If you have questions or requests regarding this Privacy Policy, contact us at{' '}
					<Link
						href='mailto:privacy@ggor.app'
						className='font-semibold hover:underline'
					>
						privacy@ggor.app
					</Link>
					.
				</p>
			</div>
		</main>
	);
}
