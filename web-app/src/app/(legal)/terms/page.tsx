import Link from 'next/link';

export default function Terms() {
	return (
		<main className='font-poppins mx-auto mb-10 flex max-w-7xl flex-1 flex-col justify-center gap-4 px-20 py-5'>
			<h1 className='text-2xl font-bold'>Terms of Service</h1>
			<p className='text-sm'>Effective date: September 28, 2025</p>
			{/* Introduction */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Introduction</h2>
				<p>
					Welcome to Eggor! These Terms of Service (&quot;Terms&quot;) govern your use of
					the Eggor cashback application and related services (the &quot;App&quot;). By
					using the App, you agree to these Terms. If you do not agree, please do not use
					the App.
				</p>
			</div>
			{/* Eligibility */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Eligibility</h2>
				<p>
					You must reside in the United States, be at least 18 years old, and have a valid
					U.S. bank account. Our Services are intended primarily for users in the Boston,
					Massachusetts area, but are available throughout the U.S. By using the App, you
					represent and warrant that you meet these requirements and are the owner or
					authorized user of any linked bank account.
				</p>
			</div>
			{/* How Eggor Works */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>How Eggor Works</h2>
				<p>
					Eggor allows users to earn cashback by checking in at participating restaurants
					through the App and paying for their meals with a linked bank account via Plaid.
					Cashback is earned on eligible transactions and will appear in your Eggor
					balance within 2-3 business days, subject to successful check-in and transaction
					verification.
				</p>
			</div>
			{/* Plaid Authorization */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Plaid Authorization</h2>
				<p>
					To use Eggor, you must authorize Plaid to access limited transaction metadata
					from your linked bank accounts. This authorization allows Eggor to verify
					qualifying purchases and award cashback. We do not receive your banking
					credentials from Plaid and we do not share your bank account numbers or full
					transaction history with merchants. For more information, see Plaid&apos;s legal
					terms at{' '}
					<Link
						className='font-semibold underline'
						href='https://plaid.com/legal/'
					>
						https://plaid.com/legal/
					</Link>
					.
				</p>
			</div>
			{/* Data Sharing with Merchants */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Data Sharing with Merchants</h2>
				<p>
					We do not share your banking credentials or full account numbers with merchants.
					We may share limited confirmation with a participating merchant that a specific
					transaction occurred at their location to validate a check-in and eligibility
					for rewards. No other banking details are shared.
				</p>
			</div>
			{/* Stripe Payouts */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Stripe Connect Payouts</h2>
				<p>
					Reward withdrawals are processed via Stripe Connect. By requesting a payout, you
					authorize Stripe to process the payout to your designated account. Eggor does
					not store your full bank or card numbers for payouts and does not have authority
					to debit your bank account. For more information, see the Stripe Connect terms
					at{' '}
					<Link
						className='font-semibold underline'
						href='https://stripe.com/legal/connect-account'
					>
						https://stripe.com/legal/connect-account
					</Link>
					.
				</p>
			</div>
			{/* User Responsibilities */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>User Responsibilities</h2>
				<p>
					You are responsible for maintaining the security of your Eggor account and
					linked bank account. Notify us immediately of any unauthorized access or
					suspected security breaches. You are also responsible for ensuring that your
					check-ins are accurate and that you pay for your meals with the linked bank
					account.
				</p>
			</div>
			{/* Account Termination */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Account Termination</h2>
				<p>
					You may terminate your account at any time in the App. We may suspend or
					terminate your account for misuse of the App, fraudulent activity, or violation
					of these Terms.
				</p>
			</div>
			{/* Limitations of Liability */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Limitations of Liability</h2>
				<p>
					Eggor is not liable for any issues arising from your experience at participating
					restaurants, delays in cashback processing due to banking systems, or outages or
					disruptions of Plaid&apos;s services. We provide the App and its services on an
					&quot;as is&quot; basis and disclaim all warranties, express or implied.
				</p>
				<p>
					To the fullest extent permitted by law, Eggor&apos;s liability for any claims
					arising out of or related to these Terms and Conditions or your use of the App
					is limited to the amount of cashback you have earned through the App. In no
					event will Eggor be liable for any indirect, incidental, special, consequential,
					or punitive damages.
				</p>
			</div>
			{/* Changes to Terms and Account Suspension */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Changes to Terms and Account Suspension</h2>
				<p>
					Eggor reserves the right to modify these Terms and Conditions at any time. We
					will notify you of significant changes. Your continued use of the App after such
					changes constitutes your acceptance of the new terms. Eggor also reserves the
					right to suspend or terminate your account for misuse of the App, fraudulent
					activity, or violation of these terms.
				</p>
			</div>
			{/* Dispute Resolution */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Dispute Resolution</h2>
				<p>
					We care about your experience and aim to resolve concerns quickly and fairly. If
					a dispute arises, please first contact us at{' '}
					<Link
						className='font-semibold underline'
						href='mailto:info@eggor.app'
					>
						info@eggor.app
					</Link>{' '}
					so we can try to resolve it informally within 30 days.
				</p>
				<p>
					If we cannot resolve it informally, you and Eggor agree that any claim or
					dispute arising out of or relating to these Terms or the App will be resolved by
					binding arbitration on an individual basis, rather than in court. This means no
					judge or jury, and no class, collective, or representative actions. The Federal
					Arbitration Act (FAA) and applicable arbitration rules will govern. Unless we
					both agree otherwise, arbitration will occur in Boston, Massachusetts, and
					Massachusetts law (consistent with the FAA) will apply.
				</p>
				<p>
					Either party may bring an individual claim in small-claims court instead of
					arbitration if the claim qualifies. This section does not prevent you from
					submitting complaints to regulators.
				</p>
				<p>
					Opt-out: You may opt out of arbitration within 30 days of creating your Eggor
					account by emailing{' '}
					<Link
						className='font-semibold underline'
						href='mailto:info@eggor.app'
					>
						info@eggor.app
					</Link>{' '}
					with your name, the email associated with your account, and a clear statement
					that you wish to opt out of arbitration. Opting out will not affect your other
					rights or obligations under these Terms.
				</p>
			</div>
			{/* Contact */}
			<div className='flex flex-col gap-2'>
				<h2 className='text-lg font-bold'>Contact</h2>
				<p>
					Questions about these Terms? Contact us at{' '}
					<Link
						className='font-semibold underline'
						href='mailto:info@eggor.app'
					>
						info@eggor.app
					</Link>
					.
				</p>
			</div>
		</main>
	);
}
