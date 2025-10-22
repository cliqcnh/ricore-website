import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | RiCore Technologies',
  description: 'Terms of Service for RiCore Technologies - Read our terms and conditions for using our services.',
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-black text-gray-300 py-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back to Home Link */}
        <Link 
          href="/" 
          className="inline-flex items-center text-electric-blue hover:text-blue-400 transition-colors mb-8 group"
        >
          <svg 
            className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-400">
            Last Updated: October 21, 2025
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-gray-300 leading-relaxed">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Agreement to Terms</h2>
            <p>
              Welcome to RiCore Technologies. By accessing or using our website{' '}
              <span className="text-blue-400">www.ricore.tech</span> (the &quot;Site&quot;) and our services, 
              you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, 
              please do not use our Site or services.
            </p>
            <p className="mt-4">
              These Terms constitute a legally binding agreement between you and RiCore Technologies 
              (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) concerning your access to and use of our services.
            </p>
          </section>

          {/* Definitions */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Definitions</h2>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>&quot;Services&quot;</strong> refers to all IT and digital solutions provided by RiCore Technologies</li>
              <li><strong>&quot;User,&quot; &quot;you,&quot;</strong> or <strong>&quot;your&quot;</strong> refers to any individual or entity using our Site or services</li>
              <li><strong>&quot;Content&quot;</strong> refers to all text, images, code, and other materials on our Site</li>
              <li><strong>&quot;Client&quot;</strong> refers to any person or entity that engages our services</li>
            </ul>
          </section>

          {/* Eligibility */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Eligibility</h2>
            <p>
              You must be at least 18 years old to use our services. By using our Site, you represent and warrant 
              that you have the legal capacity to enter into these Terms and to form a binding contract with us.
            </p>
          </section>

          {/* Services */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Our Services</h2>
            <p>RiCore Technologies provides the following services:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>Software and Web Development</li>
              <li>Mobile Application Development</li>
              <li>Database Management and Administration</li>
              <li>Cloud Services and Solutions</li>
              <li>Networking Solutions</li>
              <li>Structured Cable Installations</li>
              <li>IT Consulting and Support</li>
              <li>Cybersecurity Solutions</li>
            </ul>
            <p className="mt-4">
              Specific terms for each service will be outlined in separate service agreements or statements of work.
            </p>
          </section>

          {/* User Obligations */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. User Obligations</h2>
            <p>You agree to:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>Provide accurate and complete information when contacting us or requesting services</li>
              <li>Maintain the confidentiality of any account credentials</li>
              <li>Use our services only for lawful purposes</li>
              <li>Not interfere with or disrupt the integrity of our Site or services</li>
              <li>Not attempt to gain unauthorized access to our systems</li>
              <li>Not use our services to transmit viruses, malware, or harmful code</li>
              <li>Comply with all applicable laws and regulations</li>
            </ul>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Intellectual Property Rights</h2>
            
            <h3 className="text-xl font-semibold text-white mt-6 mb-3">6.1 Our Content</h3>
            <p>
              All content on our Site, including but not limited to text, graphics, logos, images, code, and software, 
              is the property of RiCore Technologies and is protected by copyright, trademark, and other intellectual 
              property laws. You may not reproduce, distribute, modify, or create derivative works without our express 
              written permission.
            </p>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">6.2 Client Content</h3>
            <p>
              For custom development services, intellectual property rights will be specified in the service agreement. 
              Generally, upon full payment, you will own the custom code and content we create specifically for you, 
              while we retain rights to our general methodologies, tools, and pre-existing materials.
            </p>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">6.3 License to Use</h3>
            <p>
              We grant you a limited, non-exclusive, non-transferable license to access and use our Site for personal 
              or business purposes in accordance with these Terms.
            </p>
          </section>

          {/* Payment Terms */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Payment Terms</h2>
            <p>
              Payment terms for our services will be specified in individual service agreements or invoices. Generally:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>Prices are quoted in the agreed currency and are subject to change</li>
              <li>Payment is typically required according to agreed milestones or schedules</li>
              <li>Late payments may incur additional fees</li>
              <li>We reserve the right to suspend services for non-payment</li>
              <li>Refunds, if any, will be handled according to our refund policy</li>
            </ul>
          </section>

          {/* Project Timelines */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Project Timelines and Deliverables</h2>
            <p>
              Project timelines are estimates and may be subject to change based on project scope, complexity, 
              and client responsiveness. We will make reasonable efforts to meet agreed timelines, but delays 
              caused by circumstances beyond our control will not constitute a breach of these Terms.
            </p>
          </section>

          {/* Warranties and Disclaimers */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Warranties and Disclaimers</h2>
            
            <h3 className="text-xl font-semibold text-white mt-6 mb-3">9.1 Our Warranties</h3>
            <p>
              We warrant that our services will be performed with reasonable care and skill in accordance with 
              industry standards.
            </p>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">9.2 Disclaimers</h3>
            <p className="uppercase font-semibold">
              OUR SITE AND SERVICES ARE PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, 
              EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, 
              FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
            </p>
            <p className="mt-4">
              We do not warrant that our services will be uninterrupted, error-free, or completely secure. 
              We are not responsible for any issues arising from third-party services or tools.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Limitation of Liability</h2>
            <p className="uppercase font-semibold">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, RICORE TECHNOLOGIES SHALL NOT BE LIABLE FOR ANY INDIRECT, 
              INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER 
              INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.
            </p>
            <p className="mt-4">
              Our total liability for any claim arising out of or relating to these Terms or our services shall not 
              exceed the amount paid by you to us for the specific service giving rise to the claim during the 
              12 months preceding the claim.
            </p>
          </section>

          {/* Indemnification */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">11. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless RiCore Technologies, its officers, directors, 
              employees, and agents from any claims, liabilities, damages, losses, or expenses (including reasonable 
              attorney fees) arising out of or related to:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>Your use of our services</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any rights of another party</li>
              <li>Content you provide to us</li>
            </ul>
          </section>

          {/* Confidentiality */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">12. Confidentiality</h2>
            <p>
              We respect the confidentiality of your business information. We will not disclose any confidential 
              information shared with us during the course of providing services, except as required by law or 
              with your express permission. Specific confidentiality terms may be outlined in separate 
              non-disclosure agreements.
            </p>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">13. Termination</h2>
            <p>
              We may terminate or suspend your access to our Site and services immediately, without prior notice, 
              if you breach these Terms. Upon termination:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>Your right to use our services will immediately cease</li>
              <li>You remain liable for any amounts owed to us</li>
              <li>We may delete your information from our systems</li>
              <li>Provisions that should survive termination will remain in effect</li>
            </ul>
          </section>

          {/* Dispute Resolution */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">14. Dispute Resolution</h2>
            <p>
              In the event of any dispute arising out of or relating to these Terms:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>The parties will first attempt to resolve the dispute through good-faith negotiation</li>
              <li>If negotiation fails, disputes will be resolved through arbitration in accordance with Ghana laws</li>
              <li>The arbitration will be conducted in English</li>
              <li>Each party will bear its own costs unless otherwise determined</li>
            </ul>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">15. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of Ghana, without regard 
              to its conflict of law provisions.
            </p>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">16. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will notify users of any material changes 
              by posting the new Terms on this page and updating the &quot;Last Updated&quot; date. Your continued use of 
              our Site and services after such changes constitutes your acceptance of the new Terms.
            </p>
          </section>

          {/* Severability */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">17. Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited 
              or eliminated to the minimum extent necessary, and the remaining provisions will remain in full force 
              and effect.
            </p>
          </section>

          {/* Entire Agreement */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">18. Entire Agreement</h2>
            <p>
              These Terms, together with any service agreements or statements of work, constitute the entire agreement 
              between you and RiCore Technologies regarding the use of our Site and services, superseding any prior 
              agreements.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">19. Contact Information</h2>
            <p>If you have any questions about these Terms, please contact us:</p>
            <div className="mt-4 space-y-2">
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:info@ricore.tech" className="text-blue-400 hover:text-blue-300">
                  info@ricore.tech
                </a>
              </p>
              <p>
                <strong>Phone:</strong>{' '}
                <a href="tel:0247114256" className="text-blue-400 hover:text-blue-300">
                  0247114256
                </a>
              </p>
              <p>
                <strong>Address:</strong> Ghana
              </p>
            </div>
          </section>

          {/* Acknowledgment */}
          <section className="border-t border-gray-700 pt-8">
            <p className="text-center text-gray-400 italic">
              By using RiCore Technologies services, you acknowledge that you have read, understood, 
              and agree to be bound by these Terms of Service.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
