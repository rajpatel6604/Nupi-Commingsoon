import React from "react";

const ReturnAndExchangePolicy = () => {
  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-8">
        Return and Exchange Policy
      </h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Thank you for shopping at Hejal Detergent
        </h2>
        <p className="text-base text-gray-600 leading-relaxed">
          If, for any reason, you are not completely satisfied with a purchase,
          we invite you to review our policy. The following terms are applicable
          for any products that you purchased with us.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          INTERPRETATION AND DEFINITIONS
        </h2>

        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          INTERPRETATION
        </h3>
        <p className="text-base text-gray-600 leading-relaxed mb-4">
          The words of which the initial letter is capitalized have meanings
          defined under the following conditions. The following definitions
          shall have the same meaning regardless of whether they appear in
          singular or plural.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          GENERAL RETURN POLICY
        </h2>
        <p className="text-base text-gray-600 leading-relaxed mb-4">
          Products bought from the Physical Stores can’t be returned. All items
          bought online are eligible for return and would be processed if
          conditions are met.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          REFUND POLICY
        </h2>
        <p className="text-base text-gray-600 leading-relaxed mb-4">
          In order to be eligible for a refund, you have to return the product
          within 7 days of your purchase. If the product is damaged in any way,
          or you have initiated the return after 7 days, you will not be
          eligible for a refund.
        </p>
        <p className="text-base text-gray-600 leading-relaxed mb-4">
          To ensure the product is eligible for a refund, the following
          conditions must be met:
        </p>
        <ul className="list-disc pl-6 text-base text-gray-600 mb-4">
          <li>Product was damaged</li>
          <li>Product must have the receipt or proof of purchase</li>
          <li>
            If the product you have received turns out to be damaged or of poor
            quality, please notify us as soon as possible after becoming aware
            of the issue.
          </li>
        </ul>
        <p className="text-base text-gray-600 leading-relaxed mb-4">
          After we receive your product information (Images for verification),
          our team will inspect it and process your refund. The money will be
          refunded to the original payment method used during the purchase.
        </p>
      </section>
    </div>
  );
};

export default ReturnAndExchangePolicy;
