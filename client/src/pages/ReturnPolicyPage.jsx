import React from 'react';
import { ShieldCheck, Video, MessageSquare, Truck, CheckCircle2, AlertTriangle } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function ReturnPolicyPage() {
  return (
    <div className="bg-[#F8F9FB] min-h-screen py-12 sm:py-16">
      <SEO
        title="7-Day Return & Replacement Policy - Dkart.pk"
        description="Read Dkart.pk's 7-day doorstep replacement and return policy across Pakistan, including unboxing video guidelines and fast WhatsApp support."
        canonicalUrl="https://www.dkart.pk/return-policy"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-card space-y-6">
          <div className="space-y-2">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Buyer Protection
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-dkart-charcoal tracking-tight">
              7-Day Replacement & Return Policy
            </h1>
            <p className="text-xs sm:text-sm text-gray-500">
              At Dkart.pk, we stand behind every item we ship across Pakistan. If something arrives damaged, defective, or incomplete, we replace it quickly.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <Video size={20} className="text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-amber-950 space-y-1">
              <p className="font-bold">Important: 360° Parcel Unboxing Video Required</p>
              <p className="text-xs leading-relaxed">
                Please record a clear, uncut video while opening your parcel (showing the shipping label first). Claims for transit damage, wrong item, or missing parts require an unboxing video sent within <strong>24 hours</strong> of delivery.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-black text-dkart-charcoal">How to Claim a Replacement (3 Simple Steps)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
                <span className="font-black text-dkart-blue">Step 1</span>
                <h3 className="font-bold text-dkart-charcoal">Record Unboxing</h3>
                <p className="text-gray-500">Film opening the sealed parcel and testing the item if electronic.</p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
                <span className="font-black text-dkart-blue">Step 2</span>
                <h3 className="font-bold text-dkart-charcoal">Send on WhatsApp</h3>
                <p className="text-gray-500">Share your <strong>#DK Order ID</strong> + unboxing video on <strong>+92 342 5097760</strong>.</p>
              </div>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
                <span className="font-black text-dkart-blue">Step 3</span>
                <h3 className="font-bold text-dkart-charcoal">Doorstep Exchange</h3>
                <p className="text-gray-500">Our courier collects the faulty item and delivers a fresh replacement.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200/60 space-y-2">
              <h3 className="font-bold text-emerald-900 flex items-center gap-1.5">
                <CheckCircle2 size={15} /> Eligible for Replacement (Within 7 Days)
              </h3>
              <ul className="space-y-1.5 text-emerald-900/80 list-disc pl-4">
                <li>Product arrived broken, cracked, or physically damaged.</li>
                <li>Electronic item is dead-on-arrival or not charging.</li>
                <li>Wrong product or missing attachments/accessories.</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-red-50/40 border border-red-200/60 space-y-2">
              <h3 className="font-bold text-red-900 flex items-center gap-1.5">
                <AlertTriangle size={15} /> Not Eligible
              </h3>
              <ul className="space-y-1.5 text-red-900/80 list-disc pl-4">
                <li>Used personal hygiene items (razors/epilators) without manufacturing defect.</li>
                <li>Damage caused by misuse, water exposure (on non-waterproof models), or voltage spikes.</li>
                <li>Missing original retail box, manuals, or accessories.</li>
              </ul>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="https://wa.me/923425097760?text=Assalam-o-Alaikum%20Dkart.pk%2C%20I%20need%20help%20with%20an%20order%20replacement."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition"
            >
              <MessageSquare size={15} /> Start a Replacement Claim on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
