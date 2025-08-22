import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Privacy Policy</h1>
            <p className="text-gray-600 text-lg">Last updated: July 17, 2025</p>
          </div>
          
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
            <p className="text-gray-700 leading-relaxed">
              Thank you for choosing to be part of our community at{" "}
              <a href="http://hejaldetergent.com" className="text-blue-600 hover:text-blue-800 font-semibold">
                Hejaldetergent.com
              </a>{" "}
              ("Hejal Detergent", "we", "us", or "our"). We are committed to protecting your personal information and your right to privacy.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website{" "}
              <a href="http://hejaldetergent.com" className="text-blue-600 hover:text-blue-800 font-semibold">
                http://hejaldetergent.com
              </a>, and use our mobile applications available on the Apple App Store and Google Play Store (collectively referred to as the "Services").
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-xl p-8">
          {/* Section 1: Information We Collect */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
              Information We Collect
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We may collect the following types of personal information:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Personal Data</h3>
                <p className="text-gray-600 text-sm">Name, email address, phone number, billing and shipping address.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Account Information</h3>
                <p className="text-gray-600 text-sm">Login credentials, order history, wish lists.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Payment Data</h3>
                <p className="text-gray-600 text-sm">Cardholder name, payment method, and billing address (processed securely by payment gateways).</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-800 mb-2">Device & Usage Data</h3>
                <p className="text-gray-600 text-sm">IP address, device type, operating system, browser type, location, pages visited, time spent on pages, clicks, crash logs.</p>
              </div>
            </div>
          </section>

          {/* Section 2: How We Use Your Information */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
              How We Use Your Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">We use your information to:</p>
            <div className="space-y-3">
              {[
                "Process and fulfill your orders",
                "Deliver customer support and respond to inquiries",
                "Send you order updates, offers, and promotional communications",
                "Improve our products, services, and user experience",
                "Detect and prevent fraud, abuse, or security issues",
                "Comply with legal and regulatory obligations"
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Sharing Your Information */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
              Sharing Your Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">We may share your information with:</p>
            <div className="space-y-4">
              <div className="border-l-4 border-yellow-400 pl-4">
                <h3 className="font-semibold text-gray-800">Service Providers</h3>
                <p className="text-gray-600 text-sm">For payment processing, shipping, SMS/email delivery, analytics.</p>
              </div>
              <div className="border-l-4 border-red-400 pl-4">
                <h3 className="font-semibold text-gray-800">Legal Authorities</h3>
                <p className="text-gray-600 text-sm">When required by law or in response to legal process.</p>
              </div>
              <div className="border-l-4 border-purple-400 pl-4">
                <h3 className="font-semibold text-gray-800">Business Transfers</h3>
                <p className="text-gray-600 text-sm">In connection with a merger, sale, or acquisition.</p>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
              <p className="text-green-800 font-semibold">We do NOT sell or rent your personal data to third parties.</p>
            </div>
          </section>

          {/* Section 4: Cookies and Tracking */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
              Cookies and Tracking Technologies
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We use cookies and similar technologies to personalize your experience, track usage, and analyze performance. You can control cookie settings through your browser preferences.
            </p>
          </section>

          {/* Section 5: Your Privacy Rights */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
              Your Privacy Rights
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Depending on your location, you may have rights including:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Access to your personal data",
                "Correction or deletion of your data",
                "Withdrawal of consent for marketing communications",
                "Objection to data processing for legitimate interests"
              ].map((right, index) => (
                <div key={index} className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                    <p className="text-gray-700 font-medium">{right}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-blue-100 border border-blue-300 rounded-lg p-4 mt-4">
              <p className="text-blue-800">
                To exercise your rights, contact us at{" "}
                <a href="mailto:hejaldetergent@gmail.com" className="font-semibold hover:underline">
                  hejaldetergent@gmail.com
                </a>
              </p>
            </div>
          </section>

          {/* Section 6: Data Security */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
              Data Security
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We implement reasonable security measures to protect your personal data. However, no system is 100% secure. Use our Services at your own risk.
            </p>
          </section>

          {/* Section 7: Children's Privacy */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">7</span>
              Children's Privacy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our Services are not directed to children under 13. We do not knowingly collect personal data from children.
            </p>
          </section>

          {/* Section 8: Changes to This Privacy Policy */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">8</span>
              Changes to This Privacy Policy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy periodically. We will notify you of any changes by updating the "Last updated" date at the top of this policy.
            </p>
          </section>

          {/* Section 9: Contact Us */}
          <section className="mb-0">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">9</span>
              Contact Us
            </h2>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="space-y-2">
                <p className="text-gray-800 font-semibold text-lg">Hejal Detergent</p>
                <p className="text-gray-600">
                  Website:{" "}
                  <a href="http://hejaldetergent.com" className="text-blue-600 hover:text-blue-800 font-semibold">
                    http://hejaldetergent.com
                  </a>
                </p>
                <p className="text-gray-600">
                  Email:{" "}
                  <a href="mailto:hejaldetergent@gmail.com" className="text-blue-600 hover:text-blue-800 font-semibold">
                    hejaldetergent@gmail.com
                  </a>
                </p>
                <p className="text-gray-600">
                  Phone:{" "}
                  <a href="tel:+919913399602" className="text-blue-600 hover:text-blue-800 font-semibold">
                    +91 9913399602
                  </a>
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;