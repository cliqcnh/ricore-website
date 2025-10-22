import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy | RiCore Technologies',
  description: 'Cookie Policy for RiCore Technologies - Learn about how we use cookies and similar technologies.',
};

export default function CookiePolicy() {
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
            Cookie Policy
          </h1>
          <p className="text-gray-400">
            Last Updated: October 21, 2025
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8 text-gray-300 leading-relaxed">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
            <p>
              This Cookie Policy explains how RiCore Technologies (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) uses cookies 
              and similar tracking technologies on our website{' '}
              <span className="text-blue-400">www.ricore.tech</span> (the &quot;Site&quot;).
            </p>
            <p className="mt-4">
              By using our Site, you consent to the use of cookies in accordance with this Cookie Policy. 
              If you do not agree to our use of cookies, you should disable them by following the instructions 
              in this policy or by changing your browser settings.
            </p>
          </section>

          {/* What Are Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. What Are Cookies?</h2>
            <p>
              Cookies are small text files that are placed on your device (computer, smartphone, or tablet) when 
              you visit a website. They are widely used to make websites work more efficiently and provide information 
              to website owners.
            </p>
            <p className="mt-4">
              Cookies contain information that is transferred to your device&apos;s hard drive. They help us recognize 
              your device and remember your preferences when you return to our Site.
            </p>
          </section>

          {/* Types of Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Types of Cookies We Use</h2>
            
            <h3 className="text-xl font-semibold text-white mt-6 mb-3">3.1 Essential Cookies</h3>
            <p>
              These cookies are necessary for the Site to function properly. They enable core functionality such as 
              security, network management, and accessibility. You cannot opt out of these cookies without affecting 
              the functionality of our Site.
            </p>
            <div className="mt-3 bg-gray-900 p-4 rounded-lg">
              <p className="text-sm"><strong>Examples:</strong></p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                <li>Session cookies for maintaining your session</li>
                <li>Security cookies for authentication</li>
                <li>Load balancing cookies</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">3.2 Performance Cookies</h3>
            <p>
              These cookies collect information about how visitors use our Site, such as which pages are visited most 
              often and if users receive error messages. This helps us improve the performance of our Site.
            </p>
            <div className="mt-3 bg-gray-900 p-4 rounded-lg">
              <p className="text-sm"><strong>Examples:</strong></p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                <li>Google Analytics cookies</li>
                <li>Page load time tracking</li>
                <li>Error tracking cookies</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">3.3 Functionality Cookies</h3>
            <p>
              These cookies allow our Site to remember choices you make (such as your language or region) and provide 
              enhanced, personalized features.
            </p>
            <div className="mt-3 bg-gray-900 p-4 rounded-lg">
              <p className="text-sm"><strong>Examples:</strong></p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-sm ml-4">
                <li>Language preference cookies</li>
                <li>Font size preferences</li>
                <li>Remembered form inputs</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">3.4 Targeting/Advertising Cookies</h3>
            <p>
              These cookies may be set through our Site by our advertising partners. They may be used to build a 
              profile of your interests and show you relevant ads on other sites.
            </p>
            <div className="mt-3 bg-gray-900 p-4 rounded-lg">
              <p className="text-sm"><strong>Note:</strong> Currently, we do not use advertising cookies on our Site.</p>
            </div>
          </section>

          {/* First vs Third Party */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. First-Party vs. Third-Party Cookies</h2>
            
            <h3 className="text-xl font-semibold text-white mt-6 mb-3">4.1 First-Party Cookies</h3>
            <p>
              These cookies are set directly by RiCore Technologies and can only be read by our Site. They are used 
              for essential Site functionality and to improve your user experience.
            </p>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">4.2 Third-Party Cookies</h3>
            <p>
              These cookies are set by third-party services that appear on our Site. We use the following third-party 
              services:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li><strong>Google Analytics:</strong> For website analytics and performance monitoring</li>
              <li><strong>Google Fonts:</strong> For custom typography (may set cookies for font loading)</li>
              <li><strong>Vercel Analytics:</strong> For hosting and performance metrics (if deployed on Vercel)</li>
            </ul>
          </section>

          {/* Session vs Persistent */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Session vs. Persistent Cookies</h2>
            
            <h3 className="text-xl font-semibold text-white mt-6 mb-3">5.1 Session Cookies</h3>
            <p>
              These are temporary cookies that expire when you close your browser. They are used to maintain your 
              session while browsing our Site.
            </p>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">5.2 Persistent Cookies</h3>
            <p>
              These cookies remain on your device for a set period or until you delete them. They help us recognize 
              you when you return to our Site and remember your preferences.
            </p>
          </section>

          {/* Specific Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Specific Cookies Used on Our Site</h2>
            <div className="overflow-x-auto">
              <table className="w-full mt-4 border border-gray-700">
                <thead className="bg-gray-900">
                  <tr>
                    <th className="border border-gray-700 px-4 py-2 text-left">Cookie Name</th>
                    <th className="border border-gray-700 px-4 py-2 text-left">Purpose</th>
                    <th className="border border-gray-700 px-4 py-2 text-left">Type</th>
                    <th className="border border-gray-700 px-4 py-2 text-left">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-700 px-4 py-2">_ga</td>
                    <td className="border border-gray-700 px-4 py-2">Google Analytics - User identification</td>
                    <td className="border border-gray-700 px-4 py-2">Performance</td>
                    <td className="border border-gray-700 px-4 py-2">2 years</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-700 px-4 py-2">_gid</td>
                    <td className="border border-gray-700 px-4 py-2">Google Analytics - User identification</td>
                    <td className="border border-gray-700 px-4 py-2">Performance</td>
                    <td className="border border-gray-700 px-4 py-2">24 hours</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-700 px-4 py-2">_gat</td>
                    <td className="border border-gray-700 px-4 py-2">Google Analytics - Throttle request rate</td>
                    <td className="border border-gray-700 px-4 py-2">Performance</td>
                    <td className="border border-gray-700 px-4 py-2">1 minute</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-700 px-4 py-2">next-auth.*</td>
                    <td className="border border-gray-700 px-4 py-2">Authentication session (if applicable)</td>
                    <td className="border border-gray-700 px-4 py-2">Essential</td>
                    <td className="border border-gray-700 px-4 py-2">Session</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* How We Use Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. How We Use Cookies</h2>
            <p>We use cookies for the following purposes:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li><strong>Authentication:</strong> To verify your identity and maintain your session</li>
              <li><strong>Security:</strong> To protect against fraudulent activity and enhance security</li>
              <li><strong>Preferences:</strong> To remember your settings and preferences</li>
              <li><strong>Analytics:</strong> To understand how visitors interact with our Site</li>
              <li><strong>Performance:</strong> To monitor Site performance and identify issues</li>
              <li><strong>Functionality:</strong> To provide enhanced features and personalization</li>
            </ul>
          </section>

          {/* Managing Cookies */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. How to Manage Cookies</h2>
            
            <h3 className="text-xl font-semibold text-white mt-6 mb-3">8.1 Browser Settings</h3>
            <p>
              Most web browsers allow you to control cookies through their settings. You can set your browser to:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>Refuse all cookies</li>
              <li>Accept only first-party cookies</li>
              <li>Delete cookies when you close your browser</li>
              <li>Notify you when a cookie is being set</li>
            </ul>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">8.2 Browser-Specific Instructions</h3>
            <div className="mt-4 space-y-3">
              <div className="bg-gray-900 p-4 rounded-lg">
                <p className="font-semibold">Google Chrome:</p>
                <p className="text-sm mt-2">Settings → Privacy and security → Cookies and other site data</p>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg">
                <p className="font-semibold">Mozilla Firefox:</p>
                <p className="text-sm mt-2">Options → Privacy & Security → Cookies and Site Data</p>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg">
                <p className="font-semibold">Safari:</p>
                <p className="text-sm mt-2">Preferences → Privacy → Manage Website Data</p>
              </div>
              <div className="bg-gray-900 p-4 rounded-lg">
                <p className="font-semibold">Microsoft Edge:</p>
                <p className="text-sm mt-2">Settings → Privacy, search, and services → Cookies and site permissions</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">8.3 Opt-Out Links</h3>
            <p>You can opt out of specific third-party cookies:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>
                <strong>Google Analytics:</strong>{' '}
                <a 
                  href="https://tools.google.com/dlpage/gaoptout" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300"
                >
                  Google Analytics Opt-out Browser Add-on
                </a>
              </li>
            </ul>
          </section>

          {/* Impact of Disabling */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Impact of Disabling Cookies</h2>
            <p>
              If you choose to disable cookies, some features of our Site may not function properly. Specifically:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 ml-4">
              <li>You may need to re-enter information more frequently</li>
              <li>Some personalized features may not be available</li>
              <li>Site performance and user experience may be degraded</li>
              <li>We may not be able to remember your preferences</li>
            </ul>
            <p className="mt-4">
              Essential cookies are necessary for the Site to function, and disabling them may prevent you from 
              using certain features.
            </p>
          </section>

          {/* Other Technologies */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Other Tracking Technologies</h2>
            <p>In addition to cookies, we may use other tracking technologies:</p>
            
            <h3 className="text-xl font-semibold text-white mt-6 mb-3">10.1 Web Beacons</h3>
            <p>
              Small graphic images (also known as pixel tags) that may be included in our emails or on our Site 
              to track user interaction.
            </p>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">10.2 Local Storage</h3>
            <p>
              HTML5 local storage allows us to store data locally on your device for improved performance and 
              functionality.
            </p>

            <h3 className="text-xl font-semibold text-white mt-6 mb-3">10.3 Analytics Tools</h3>
            <p>
              We use analytics tools like Google Analytics to collect aggregated data about Site usage and 
              visitor behavior.
            </p>
          </section>

          {/* Do Not Track */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">11. Do Not Track Signals</h2>
            <p>
              Some browsers include a &quot;Do Not Track&quot; (DNT) feature that signals to websites that you do not want 
              your online activity tracked. Currently, there is no industry consensus on how to respond to DNT signals. 
              At this time, our Site does not respond to DNT signals, but we respect your privacy choices through other 
              means as outlined in this policy.
            </p>
          </section>

          {/* Updates */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">12. Updates to This Cookie Policy</h2>
            <p>
              We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or 
              our business practices. We will notify you of any material changes by posting the updated policy on 
              this page with a new &quot;Last Updated&quot; date.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">13. Contact Us</h2>
            <p>
              If you have any questions about our use of cookies or this Cookie Policy, please contact us:
            </p>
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
            </div>
          </section>

          {/* Consent */}
          <section className="border-t border-gray-700 pt-8">
            <p className="text-center text-gray-400 italic">
              By continuing to use our Site, you consent to our use of cookies as described in this Cookie Policy.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
