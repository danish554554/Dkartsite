import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageSquare, Truck, RotateCcw } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function ContactPage() {
  return (
    <div className="bg-[#F8F9FB] min-h-screen py-12 sm:py-16">
      <SEO
        title="Contact Us - Dkart Pakistan"
        description="Contact Dkart.pk support on WhatsApp (+92 342 5097760) or email (admindkart@gmail.com) for order tracking, product inquiries, and replacement claims."
        canonicalUrl="https://www.dkart.pk/contact"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-dkart-blue bg-blue-50 px-3 py-1 rounded-full">
            Customer Support
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-dkart-charcoal tracking-tight">
            We're Here to Help
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-lg mx-auto">
            Have a question about a product, your parcel tracking, or a replacement request? Reach our Islamabad support team directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-card space-y-5">
            <h2 className="text-lg font-black text-dkart-charcoal">Direct Support Channels</h2>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                  <Phone size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-dkart-charcoal">WhatsApp & Call Helpline</h3>
                  <p className="text-gray-600 font-semibold">+92 342 5097760</p>
                  <p className="text-[11px] text-gray-400">Fastest response for order confirmation & claims</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-blue-50 text-dkart-blue">
                  <Mail size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-dkart-charcoal">Official Email</h3>
                  <p className="text-gray-600 font-semibold">admindkart@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-orange-50 text-dkart-orange">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-dkart-charcoal">Head Office & Dispatch</h3>
                  <p className="text-gray-600">Sangham Town Khanna Dhak, Islamabad, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-gray-100 text-gray-700">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-dkart-charcoal">Support Hours</h3>
                  <p className="text-gray-600">Monday – Saturday: 10:00 AM – 8:00 PM (PKT)</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/923425097760?text=Assalam-o-Alaikum%20Dkart.pk%20Support!"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-sm"
            >
              <MessageSquare size={16} /> Chat on WhatsApp Now
            </a>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-card space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-lg font-black text-dkart-charcoal">Quick Self-Service</h2>
              <p className="text-xs text-gray-500 leading-relaxed">
                Looking to check where your parcel is or review our 7-day replacement steps?
              </p>

              <Link
                to="/track-order"
                className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 hover:bg-blue-50/50 border border-gray-200/70 transition"
              >
                <Truck size={20} className="text-dkart-blue flex-shrink-0" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-dkart-charcoal">Track Your Order</h3>
                  <p className="text-[11px] text-gray-500">Enter your #DK order ID and phone number</p>
                </div>
              </Link>

              <Link
                to="/return-policy"
                className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 hover:bg-blue-50/50 border border-gray-200/70 transition"
              >
                <RotateCcw size={20} className="text-dkart-orange flex-shrink-0" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-dkart-charcoal">7-Day Replacement Policy</h3>
                  <p className="text-[11px] text-gray-500">Step-by-step unboxing & exchange guide</p>
                </div>
              </Link>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60 text-xs text-amber-900">
              <strong>Tip:</strong> When messaging us about an order, always share your <strong>#DK Order ID</strong> for instant help.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
