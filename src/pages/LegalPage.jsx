import React from 'react';
import { ArrowLeft, ShieldCheck, FileText, Scale } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const LegalPage = ({ mode }) => {
  const { navigateTo } = useShop();

  const isTerms = mode === 'terms';

  const termsSections = [
    {
      id: 'acceptance',
      title: '1. Acceptance of Terms & Eligibility',
      body: [
        'Welcome to Grumpy Nation ("Grumpy Nation", "we", "us", or "our"). By accessing, browsing, creating an account, or placing an order through our website and digital storefront, you confirm that you have read, understood, and agree to be bound by these Terms and Conditions and our Privacy Policy.',
        'You must be at least 18 years of age (or the age of legal majority in your jurisdiction) to register an account or purchase merchandise. By submitting an order, you represent that all registration, billing, and shipping details provided are accurate, current, and complete.'
      ]
    },
    {
      id: 'accounts',
      title: '2. Patron Accounts & Security',
      body: [
        'You are solely responsible for maintaining the confidentiality of your login credentials, password, and all activity occurring under your Grumpy Nation account. Notify us immediately if you suspect unauthorized access or a security breach.',
        'We reserve the right to suspend, restrict, or terminate accounts that violate these Terms, engage in fraudulent chargebacks, abuse return privileges, or attempt unauthorized automated scraping or resale.'
      ]
    },
    {
      id: 'products',
      title: '3. Merchandise, Craftsmanship & Availability',
      body: [
        'Grumpy Nation produces small-batch luxury apparel, Goodyear-welted footwear, leather goods, and accessories. All descriptions, weights, measurements, and editorial photographs are presented as accurately as possible; however, slight variations in color, grain, or texture may occur due to natural materials (such as Mongolian cashmere and vegetable-tanned calfskin) and individual display calibrations.',
        'All items are subject to availability. Placing an item in your shopping bag does not reserve inventory. We reserve the right to limit quantities per household or discontinue any seasonal capsule without prior notice.'
      ]
    },
    {
      id: 'pricing',
      title: '4. Pricing, Taxes & Payment Authorization',
      body: [
        'All prices are listed in United States Dollars (USD) unless otherwise specified and exclude applicable sales taxes, customs duties, and selected express delivery fees, which are calculated transparently at checkout prior to payment confirmation.',
        'We accept major credit/debit cards, Apple Pay, and eligible installment providers. By submitting payment, you authorize us and our PCI-DSS compliant payment processors to charge the total order amount. Orders flagged by automated fraud-screening systems may require additional identity verification before dispatch.'
      ]
    },
    {
      id: 'shipping',
      title: '5. Order Processing, Shipping & Risk of Loss',
      body: [
        'Orders placed before 4:00 PM local atelier time on business days are prioritized for same-day inspection, steaming, archival boxing, and courier handover. Estimated transit windows (Express Air, Standard Doorstep, or White-Glove VIP Concierge) are good-faith estimates and are not guaranteed against weather, customs inspections, or carrier force majeure delays.',
        'High-value shipments may require an adult signature upon delivery. Risk of loss and title for all purchased merchandise pass to you upon verified delivery to the shipping address provided at checkout.'
      ]
    },
    {
      id: 'returns',
      title: '6. 30-Day Returns, Exchanges & Refunds',
      body: [
        'Unworn, unwashed, and unaltered merchandise in its original condition—with all atelier tags, serial cards, dust bags, shoe boxes, and protective packaging intact—is eligible for return or exchange within 30 calendar days of delivery.',
        'Footwear must be tried on carpeted surfaces only; soles showing scuffs, creases, or outdoor wear will not be accepted. Custom-altered garments, pierced jewelry, and final-sale archive pieces are non-returnable unless defective upon arrival. Approved refunds are credited to the original payment method within 5–10 business days following atelier inspection.'
      ]
    },
    {
      id: 'ip',
      title: '7. Intellectual Property Rights',
      body: [
        'All trademarks, service marks, logos ("GROMPY", "GRUMPY NATION"), garment designs, editorial lookbook imagery, copy, graphics, and site architecture are the exclusive intellectual property of Grumpy Nation and its licensors. Unauthorized reproduction, commercial redistribution, or derivative use is strictly prohibited.'
      ]
    },
    {
      id: 'liability',
      title: '8. Disclaimer of Warranties & Limitation of Liability',
      body: [
        'Except for our 2-Year Atelier Craftsmanship Warranty covering structural seams, stitching, and hardware under normal wear, our storefront and services are provided on an "as-is" and "as-available" basis. To the fullest extent permitted by law, Grumpy Nation shall not be liable for any indirect, incidental, punitive, or consequential damages arising from your use of the platform, and our total aggregate liability for any claim shall not exceed the amount paid by you for the specific order giving rise to the claim.'
      ]
    },
    {
      id: 'governing-law',
      title: '9. Indemnification, Disputes & Governing Law',
      body: [
        'You agree to indemnify and hold harmless Grumpy Nation, its founders, officers, partners, and affiliates from any claims, losses, or legal fees resulting from your breach of these Terms or misuse of the platform.',
        'These Terms are governed by applicable commercial law without regard to conflict-of-law principles. Any dispute shall first be addressed in good faith through our client concierge before pursuing formal arbitration or small-claims resolution. We may update these Terms at any time; continued use constitutes acceptance.'
      ]
    }
  ];

  const privacySections = [
    {
      id: 'collection',
      title: '1. Information We Collect',
      body: [
        'When you browse Grumpy Nation, create an account, or place an order, we collect information you provide directly: full name, email address, phone number (for SMS delivery alerts), billing and shipping addresses, garment sizing preferences, and order history.',
        'We also automatically collect technical metadata—including IP address, browser type, device identifiers, pages viewed, and session interactions—to keep our storefront fast, secure, and tailored to your viewport.'
      ]
    },
    {
      id: 'usage',
      title: '2. How We Use Your Information',
      body: [
        'We process your personal data strictly for legitimate business and fulfillment purposes: authenticating your account, processing payments, inspecting and dispatching your orders, generating tracking references, sending real-time SMS/email delivery updates, handling returns, and preventing fraudulent transactions.',
        'With your consent, we may send private invitations to seasonal capsule drops, lookbook previews, and atelier announcements. You may unsubscribe from promotional communications at any time.'
      ]
    },
    {
      id: 'sharing',
      title: '3. Trusted Service Providers & Logistics Partners',
      body: [
        'Grumpy Nation never sells, rents, or trades your personal data to third-party data brokers. We share only the minimum necessary information with vetted service partners who enable our platform: PCI-DSS Level 1 payment gateways, verified express courier and logistics networks for doorstep delivery, cloud infrastructure providers, and transactional email/SMS services.',
        'All service partners are contractually bound to protect your data and use it solely to perform services on our behalf.'
      ]
    },
    {
      id: 'security',
      title: '4. Data Security & Payment Protection',
      body: [
        'All communications between your browser and our platform are protected via 256-bit TLS encryption. Full credit card numbers and CVV codes are tokenized directly by certified payment processors and are never stored in plain text on Grumpy Nation servers.',
        'While we implement industry-standard administrative, technical, and physical safeguards, no internet transmission is 100% immune from risk; we encourage using a strong, unique password for your account.'
      ]
    },
    {
      id: 'cookies',
      title: '5. Cookies & Local Storage',
      body: [
        'We use essential cookies and browser storage to preserve your shopping bag items, wishlist selections, active session state, and delivery preferences across page transitions. Optional analytics cookies help us measure site performance and improve catalog discovery.'
      ]
    },
    {
      id: 'retention',
      title: '6. Data Retention & Your Privacy Rights',
      body: [
        'We retain order records and tax invoices for as long as required by applicable commercial and accounting laws, and maintain account profile data while your account remains active.',
        'Depending on your jurisdiction (including GDPR and CCPA/CPRA rights), you have the right to request access to the personal data we hold about you, request corrections, request deletion of your account, or object to certain processing activities by contacting our privacy team.'
      ]
    },
    {
      id: 'children',
      title: '7. Children’s Privacy & Policy Updates',
      body: [
        'Our storefront is intended for adults and is not directed at individuals under 18 years of age. We do not knowingly collect personal information from minors. If we learn that minor data has been collected inadvertently, we will delete it promptly.',
        'We may revise this Privacy Policy periodically to reflect operational, legal, or regulatory updates. The "Last Updated" date below indicates the most recent revision.'
      ]
    }
  ];

  const sections = isTerms ? termsSections : privacySections;

  return (
    <div className="min-h-screen py-4 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 space-y-5">
      
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE9E4]">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Storefront</span>
        </button>

        {/* Quick Switcher between Terms & Privacy */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigateTo('terms')}
            className={`h-9 px-4 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
              isTerms
                ? 'bg-black text-white shadow-sm'
                : 'bg-white text-neutral-700 border border-[#E5E4DE] hover:border-black'
            }`}
          >
            <Scale size={13} />
            <span>Terms &amp; Conditions</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('privacy')}
            className={`h-9 px-4 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
              !isTerms
                ? 'bg-black text-white shadow-sm'
                : 'bg-white text-neutral-700 border border-[#E5E4DE] hover:border-black'
            }`}
          >
            <ShieldCheck size={13} />
            <span>Privacy Policy</span>
          </button>
        </div>
      </div>

      {/* Document Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E8E4] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block mb-1">
            Grumpy Nation Legal &amp; Compliance
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-normal text-[#0B0B0B]">
            {isTerms ? 'Terms & Conditions of Sale' : 'Privacy & Data Protection Policy'}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 max-w-2xl">
            {isTerms
              ? 'Governing your use of the Grumpy Nation storefront, orders, payments, express delivery, returns, and intellectual property.'
              : 'Explaining how Grumpy Nation collects, protects, processes, and safeguards your personal and order information.'}
          </p>
        </div>

        <div className="text-xs font-mono text-neutral-500 shrink-0">
          Last Updated: November 27, 2026
        </div>
      </div>

      {/* 12-Column Split: Sticky Index (3 Cols) + Full Legal Document (9 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Sticky Table of Contents */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 bg-white rounded-2xl p-5 border border-[#E8E8E4] space-y-2">
          <div className="flex items-center gap-2 pb-2.5 mb-2 border-b border-[#EAE9E4]">
            <FileText size={14} className="text-[#C8A45D]" />
            <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-neutral-800">
              Clause Index
            </span>
          </div>
          <nav className="space-y-1">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="block py-1.5 px-2.5 rounded-lg text-xs text-neutral-600 hover:text-black hover:bg-[#FAF9F6] transition-colors"
              >
                {sec.title}
              </a>
            ))}
          </nav>
        </aside>

        {/* Right Full Clauses Content */}
        <div className="lg:col-span-9 bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E8E4] space-y-8">
          {sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-2.5 pb-6 border-b border-[#F0EFEA] last:border-b-0 last:pb-0">
              <h2 className="font-display text-xl sm:text-2xl font-normal text-[#0B0B0B]">
                {sec.title}
              </h2>
              {sec.body.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

      </div>
    </div>
  );
};
