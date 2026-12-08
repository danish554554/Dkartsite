import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, CheckCircle2, PackageCheck, MapPin, MessageSquare } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function AboutPage() {
  return (
    <div className="bg-[#F8F9FB] min-h-screen py-12 sm:py-16">
      <SEO
        title="About Us - Dkart Pakistan"
        description="Learn about Dkart.pk, Pakistan's trusted online store for personal care, hair styling tools, and smart lifestyle essentials with nationwide Cash on Delivery."
        canonicalUrl="https://www.dkart.pk/about"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-card space-y-5">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-dkart-blue bg-blue-50 px-3 py-1 rounded-full">
            About Dkart Pakistan
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-dkart-charcoal tracking-tight">
            Honest Products, Quality Checked Before Every Dispatch.
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            Dkart.pk was built to solve one simple problem in Pakistani online shopping: customers deserve to receive the exact product they saw in the photos — tested, safely packed, and backed by responsive local support.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Operating from Islamabad and delivering nationwide via trusted couriers including TCS and Leopards, every order is inspected by our team before sealing so you never have to worry about dead batteries, missing attachments, or damaged packaging.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
              <PackageCheck size={20} className="text-dkart-blue" />
              <h3 className="text-sm font-bold text-dkart-charcoal">Pre-Dispatch Check</h3>
              <p className="text-xs text-gray-500">Every electronic & grooming item is checked before packing.</p>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
              <Truck size={20} className="text-dkart-orange" />
              <h3 className="text-sm font-bold text-dkart-charcoal">2–4 Day Delivery</h3>
              <p className="text-xs text-gray-500">Nationwide Cash on Delivery across 100+ Pakistani cities.</p>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-1.5">
              <ShieldCheck size={20} className="text-emerald-600" />
              <h3 className="text-sm font-bold text-dkart-charcoal">7-Day Replacement</h3>
              <p className="text-xs text-gray-500">Hassle-free doorstep replacement for defective items.</p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <MapPin size={15} className="text-dkart-orange flex-shrink-0" />
              <span>Sangham Town Khanna Dhak, Islamabad, Pakistan</span>
            </div>
            <div className="flex gap-3">
              <Link to="/shop" className="px-5 py-2.5 bg-dkart-blue text-white rounded-xl text-xs font-bold hover:bg-dkart-blue-hover transition">
                Browse Products
              </Link>
              <a
                href="https://wa.me/923425097760"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition inline-flex items-center gap-1.5"
              >
                <MessageSquare size={14} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
