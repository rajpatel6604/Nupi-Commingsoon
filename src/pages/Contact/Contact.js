import React, { useState } from "react";
import { apiPaths } from "../../service/apiPaths";
import ApiService from "../../service/ApiService";
// Assuming ApiService is a custom service for making API calls
// import ApiService from "../../services/ApiService"; 
// import { apipaths } from "../../services/apiPaths";


const Contact = () => {
  // State to hold form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // State for loading and response messages
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState({ type: "", text: "" });

  // Handles input changes and updates the state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handles form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg({ type: "", text: "" });

    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setResponseMsg({ type: "error", text: "Please fill out all fields." });
      setLoading(false);
      return;
    }

    try {
      // Make the API call
      const response = await ApiService({
        method: "POST",
        endpoint: apiPaths.contactUs,
        data: formData,
      });

      if (response.success) {
        setResponseMsg({ type: "success", text: "Your message was sent successfully!" });
        // Clear the form
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setResponseMsg({ type: "error", text: response.message || "An unknown error occurred." });
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setResponseMsg({ type: "error", text: "Failed to send message. Please try again later." });
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <div className="w-full bg-[#182134] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            We're here to answer your questions and provide the support you
            need. Reach out and let's start a conversation.
          </p>
        </div>
      </div>

      {/* Contact Cards */}
      <div className="container mx-auto px-4 -mt-12 relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Phone Card */}
          <div className="bg-white rounded-xl p-6 shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="w-16 h-16 bg-[#182134] bg-opacity-10 rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#182134]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-center text-[#2b8dc7]">
              For Enquiries
            </h3>
            <a
              href="tel:9913399602"
              className="text-lg font-medium text-[#182134] text-center block mt-2 hover:text-[#2b8dc7]"
            >
              +91 9913399602
            </a>
          </div>

          {/* Email Card */}
          <div className="bg-white rounded-xl p-6 shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="w-16 h-16 bg-[#182134] bg-opacity-10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#182134]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-center text-[#2b8dc7]">
              Email Us
            </h3>
            <a
              href="mailto:hejaldetergent@gmail.com"
              className="text-lg font-medium text-[#182134] text-center block mt-2 hover:text-[#2b8dc7]"
            >
              hejaldetergent@gmail.com
            </a>
          </div>

          {/* Location Card */}
          <div className="bg-white rounded-xl p-6 shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="w-16 h-16 bg-[#182134] bg-opacity-10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#182134]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <h3 className="text-xl font-semibold text-center text-[#2b8dc7]">
              Our Location
            </h3>
            <p className="text-lg font-medium text-gray-600 text-center mt-2 leading-relaxed">
              P/N.1812, Nr.Ambaji Temple, Mehsana-Becharaji Highway, At.Balol,
              Ta.&Dist. Mehsana (Guj.)-384410
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Send Us a Message
                </h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below, and our team will get back to you
                  shortly.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <label
                      htmlFor="name"
                      className="block text-gray-700 text-sm font-medium mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#182134] focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="email"
                      className="block text-gray-700 text-sm font-medium mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#182134] focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="subject"
                      className="block text-gray-700 text-sm font-medium mb-2"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      placeholder="How can we help you?"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#182134] focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-gray-700 text-sm font-medium mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      placeholder="Please describe your inquiry in detail..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#182134] focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  {/* Response Message */}
                  {responseMsg.text && (
                    <div className={`mb-4 p-3 rounded-lg text-center ${
                        responseMsg.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                        {responseMsg.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#182134] hover:bg-[#2b8dc7] text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#182134] focus:ring-opacity-50 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>

            {/* Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex items-center">
              <div className="rounded-2xl overflow-hidden shadow-lg h-full max-h-[550px] w-full">
                <img
                  className="w-full h-full object-cover"
                  src="https://res.cloudinary.com/djnx3xdft/image/upload/v1747373732/ed38767a0b_fvngd2.jpg"
                  alt="Contact Us"
                  onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/600x550/182134/FFFFFF?text=Contact+Us'; }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Distributor and Map Section would go here, assuming they are separate components or static */}
      {/* <Distributor /> */}
      <div className="container mx-auto pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white p-4 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Find Us
            </h2>
            <div className="rounded-xl overflow-hidden aspect-w-16 aspect-h-9">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1538.1179233837022!2d72.25955767708876!3d23.522373628991577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c6b14a5f878ff%3A0x6c7c6d2b728089b0!2sHejal%20Detergent%20Manufacturer!5e0!3m2!1sen!2sin!4v1740394423054!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: "0" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
