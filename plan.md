# Eggor Business Plan

---

## 1. Executive Summary

Eggor is a Gen Z–focused cashback platform that fronts consumers’ rebates instantly—no thresholds, no fees, no delays. We partner with retailers and restaurants, negotiate rebate rates, advance users’ share immediately (subject to a brief “micro-hold” tied to each merchant’s return/dispute window), then invoice partners on Net-30/45 terms. Eggor earns its margin on the split rebate and late-fee interest, while driving merchant growth through measurable incremental lift.

---

## 2. Market Analysis

- **Total Addressable Market**
  - U.S. digital cashback industry: \$20 billion ARR in 2025
  - Gen Z (10–25 yr): 40 million consumers, \$360 billion spending power
- **Competitor Landscape**
  - Rakuten, Ibotta: 30-day holds, \$5+ minimums
  - Ibotta Pay, Dosh: real-time fronting but UX/capital constraints
  - Honey: points system, delays, ceilings
- **Opportunity**
  - Instant gratification is table-stakes for Gen Z
  - Zero-floor, zero-expiration taps micro-transaction psychology
  - Many merchants lack turnkey cashback solutions

---

## 3. Product & Technology

### 3.1 Core Platform

1. **User App (Web/PWA)**

   - **Onboarding**: Email/magic-link sign-up; Plaid card-linking + manual fallback
   - **Dashboard**: Real-time balance; per-merchant hold timers; transaction history
   - **Payouts**: Daily ACH batch at midnight; funds land in “Eggor Wallet”

2. **Merchant Portal**

   - **Campaigns**: Set rebate rate, hold-window, performance tiers, budget cap
   - **Analytics**: Sales lift, user acquisition, ROI modeling from coupon-loss data

3. **Backend & Integrations**
   - **Return-period DB**: Configurable per merchant/vertical
   - **Anomaly-Detection**:
     - AI flags on velocity, geolocation, device fingerprint
     - Human-review queue (SLA < 4 hrs)
   - **Billing & Invoicing**: Automated via Xero; Net-30/45 + penalty logic
   - **Escrow & Finance**: Merchant-funded escrow; \$1 M revolving credit; 2–3 mo cash reserve
   - **Payments-Tax**: 1099-K reporting via TaxJar/Taxify

---

## 4. Business Model

| Revenue Stream          | Details                                                                                  |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| **Merchant Commission** | Negotiate 5–10% rebate; Eggor retains 3–5%, consumer gets 2–5%.                          |
| **Performance Tiers**   | Optional “boost” days (+2%), new-customer premiums at higher rates.                      |
| **Late-Fee Interest**   | Automatic 12% APR pro-rata on unpaid invoices past Net-30/45 (warnings at 15 & 30 days). |
| **Escrow Interest**     | Float interest on merchant-funded escrow balances.                                       |

**Unit Economics (per \$100 spend)**

- Gross rebate: \$10
- Consumer paid: \$4 → Eggor revenue: \$6
- Fraud & chargeback reserve (2%): \$2
- Ops & payment fees (1%): \$1
- **Contribution**: \$3 (30%)

---

## 5. Operations & Risk Management

1. **Contracts & Credit**
   - Net-30 for small chains; Net-45 for large; credit assessments; per-merchant caps
2. **Payout Controls**
   - Hold-windows per merchant; 1–2% reserve for disputes
   - Daily cut-off at 00:00 UTC; “Last run” timestamp visible
3. **Fraud Monitoring**
   - Tier 1: AI flags; Tier 2: human review
4. **Compliance**
   - Money-transmitter licensing check; PCI-DSS; 1099-K reporting

---

## 6. Risks & Mitigations

| Risk                 | Impact         | Mitigation                                                                 |
| -------------------- | -------------- | -------------------------------------------------------------------------- |
| Merchant non-payment | Cash-flow hit  | Escrow backstop; credit checks; caps; late-fee enforcement; legal remedies |
| Fraud & chargebacks  | Margin erosion | AI + human review; reserve pool; KYC velocity caps                         |
| Processor fees       | Cost overruns  | Volume discounts; batch payouts; explore push APIs                         |
| Regulatory licensing | Operational    | Early legal review; escrow structure; avoid holding consumer funds         |
| Competitive copycats | Market share   | Brand affinity; gamification; exclusive influencer partnerships            |

---

## Conclusion

Eggor’s “instant, zero-floor” cashback model—backed by robust merchant contracts, risk controls, and Gen Z–centric marketing—positions it to capture a leading share of the next generation’s spending habits. Execute the beta flawlessly, prove ROI to merchants, and scale methodically for sustained growth.
