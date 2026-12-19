import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

export function PrivacyPolicyPage() {
  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          Legal
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-8">
          Privacy Policy
        </motion.h1>
        
        <motion.div variants={fadeUp} className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/60 shadow-[0_4px_30px_rgba(0,0,0,0.015)] prose prose-slate max-w-none text-slate-600">
          <p><strong>Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong></p>
          <p>Welcome to TestRightNow. Your privacy is critically important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website, mobile application, and educational services.</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Information We Collect</h3>
          <p>We only collect information about you if we have a reason to do so, for example, to provide our Services, to communicate with you, or to make our Services better.</p>
          <ul className="list-disc pl-5 space-y-2 my-4">
            <li><strong>Basic Account Information:</strong> To set up your account, we require basic information like your name, phone number, and email address.</li>
            <li><strong>Usage Information:</strong> We collect information about your usage of our Services, such as your study progress, learning milestones, and interactions with the platform to support structured daily preparation.</li>
            <li><strong>Device and Log Data:</strong> We collect information that web browsers, mobile devices, and servers typically make available, such as IP address, browser type, device identifiers, and operating system.</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. How We Use Information</h3>
          <p>We use the information we collect for the following purposes:</p>
          <ul className="list-disc pl-5 space-y-2 my-4">
            <li>To provide, maintain, and improve our Services, including the structured daily preparation journey.</li>
            <li>To monitor and analyze learning trends and platform usage.</li>
            <li>To communicate with you regarding service notifications, security alerts, and administrative messages.</li>
            <li>To troubleshoot technical issues and optimize performance.</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. Sharing Information</h3>
          <p>We do not sell your private personal information. We may share information about you in limited circumstances, such as with vendors who need to know information in order to help us provide our Services (e.g., payment gateways like Razorpay, authentication, and hosting providers), or when required by law.</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Security</h3>
          <p>While no online service is 100% secure, we work very hard to protect information about you against unauthorized access, use, alteration, or destruction, and maintain industry-standard security practices.</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. Contact Us</h3>
          <p>If you have any questions about this Privacy Policy, please contact us at <strong>testrightnow.edu@gmail.com</strong> or call us at <strong>+91 9400325294</strong>.</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function TermsOfServicePage() {
  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          Legal
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-8">
          Terms of Service
        </motion.h1>
        
        <motion.div variants={fadeUp} className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/60 shadow-[0_4px_30px_rgba(0,0,0,0.015)] prose prose-slate max-w-none text-slate-600">
          <p><strong>Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong></p>
          <p>These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the TestRightNow website, mobile application, and educational services (&ldquo;Services&rdquo;). Please review these terms carefully.</p>
          
          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Acceptance of Terms</h3>
          <p>By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, you may not access or use our Services.</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Description of Service</h3>
          <p>TestRightNow provides an educational platform for CAT preparation, offering structured learning journeys, concept activities, practice sessions, and progress tracking. We offer a free access tier (CAT Explorer) and a paid premium tier (CAT Focuser: ₹1,000 one-time fee).</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. User Accounts</h3>
          <p>You may need to create an account to use our Services. You are responsible for safeguarding your credentials, and you agree not to share your account access with third parties.</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Intellectual Property</h3>
          <p>The Services, curriculum organization, milestone architecture, questions, and content are the proprietary property of TestRightNow and its licensors. Unauthorized copying, distribution, or reproduction is strictly prohibited.</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. Disclaimer</h3>
          <p>Your use of the Services is at your sole risk. The Services are provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis. TestRightNow is an independent preparation platform. TestRightNow does not guarantee admissions to any institution or specific percentile scores.</p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">6. Limitation of Liability</h3>
          <p>To the maximum extent permitted by applicable law, TestRightNow shall not be liable for any indirect, incidental, or consequential damages resulting from your use of or inability to access the Services.</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function RefundPolicyPage() {
  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 pb-20 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          Commercial Terms
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-8">
          Refund &amp; Cancellation Policy
        </motion.h1>
        
        <motion.div variants={fadeUp} className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/60 shadow-[0_4px_30px_rgba(0,0,0,0.015)] prose prose-slate max-w-none text-slate-600 space-y-6">
          <p><strong>Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong></p>
          <p>
            At TESTRIGHTNOW, we believe in complete commercial transparency. We do not use deceptive pricing, hidden charges, or artificial discounts. This policy outlines our refund and cancellation terms for our paid plans.
          </p>

          <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-5 my-6 flex items-start gap-3.5">
            <ShieldCheck size={22} className="text-[#5B4DFF] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Transparent One-Time Payment</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                CAT Focuser is offered at a transparent, one-time fee of <strong>₹1,000</strong>. There are no recurring monthly charges, no automatic renewals, and no surprise debits.
              </p>
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">1. Free Plan First (Try Before You Pay)</h3>
          <p>
            We actively encourage all students to begin with our free plan, <strong>CAT Explorer</strong>. This allows you to explore the dashboard, inspect the Guided Learning journey, experience our concept activities, and determine whether the platform suits your study habits before making any payment.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">2. Digital Service Nature</h3>
          <p>
            Upon completing payment for <strong>CAT Focuser</strong> (₹1,000 one-time), full digital access to all milestones, sessions, activities, tests, and tracking features is activated immediately on your registered account.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">3. Refund Eligibility</h3>
          <p>
            We process full refunds under the following circumstances:
          </p>
          <ul className="list-disc pl-5 space-y-2 my-3">
            <li><strong>Duplicate Transaction:</strong> If your payment method was debited more than once for the same account upgrade due to a network glitch or payment gateway retry.</li>
            <li><strong>Activation Failure:</strong> If payment was successful via Razorpay but your premium access failed to activate within 24 hours and our technical team cannot resolve it.</li>
            <li><strong>Defect / Non-Accessibility:</strong> If a technical defect within the first 7 days of purchase prevents you from accessing the learning platform entirely and cannot be resolved by support.</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">4. How to Request a Refund</h3>
          <p>
            To initiate a refund request, please contact our support team with your payment details:
          </p>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 my-4 space-y-2 text-sm">
            <p><strong>Email:</strong> testrightnow.edu@gmail.com</p>
            <p><strong>Phone / WhatsApp:</strong> +91 9400325294</p>
            <p><strong>Required Details:</strong> Registered phone number, email address, Razorpay Payment ID, and date of transaction.</p>
          </div>
          <p>
            Eligible refund requests are reviewed within 2 business days. Once approved, the refund is credited back to the original payment source within 5 to 7 business days as per standard banking timelines.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-3">5. Cancellations</h3>
          <p>
            Since CAT Focuser is a single one-time payment with no recurring subscription, there are no ongoing subscriptions to cancel. Your access remains active for the complete duration of your CAT preparation cycle.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
