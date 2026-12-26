import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, TrendingUp, Flame, Star, ArrowRight, ShieldCheck, Quote } from 'lucide-react';
import HeroBanner from '../components/home/HeroBanner';
import CategorySection from '../components/home/CategorySection';
import TrustSection from '../components/home/TrustSection';
import PromoStrip from '../components/home/PromoStrip';
import ProductCard from '../components/common/ProductCard';
import { FadeIn, StaggerGrid, StaggerItem } from '../components/ui/motion';
import { api } from '../services/api';
import SEO from '../components/common/SEO';

import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from '../data/initialCatalog';

export default function HomePage() {
  // 1. Instant 0ms Pre-Hydrated State (loads instantly from bundle / local cache)
  const [categories, setCategories] = useState(() => {
    try {
      const cached = localStorage.getItem('dkart_home_cats');
      return cached ? JSON.parse(cached) : INITIAL_CATEGORIES;
    } catch (e) {
      return INITIAL_CATEGORIES;
    }
  });

  const [featuredProducts, setFeaturedProducts] = useState(() => {
    try {
      const cached = localStorage.getItem('dkart_home_featured');
      return cached ? JSON.parse(cached) : INITIAL_PRODUCTS.slice(0, 8);
    } catch (e) {
      return INITIAL_PRODUCTS.slice(0, 8);
    }
  });

  const [featuredReviews, setFeaturedReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadHomeData() {
      try {
        // Fast parallel fetch to revalidate with Supabase in the background
        const [catsRes, prodsRes, reviewsRes] = await Promise.all([
          api.getCategories(),
          api.getProducts({ limit: 12 }),
          api.getFeaturedReviews().catch(() => null)
        ]);

        if (catsRes && catsRes.success && catsRes.data?.length > 0) {
          setCategories(catsRes.data);
          try { localStorage.setItem('dkart_home_cats', JSON.stringify(catsRes.data)); } catch (e) {}
        }

        if (prodsRes && prodsRes.success && prodsRes.data?.length > 0) {
          setFeaturedProducts(prodsRes.data.slice(0, 8));
          try { localStorage.setItem('dkart_home_featured', JSON.stringify(prodsRes.data.slice(0, 8))); } catch (e) {}
        }

        if (reviewsRes && reviewsRes.success && Array.isArray(reviewsRes.data)) {
          setFeaturedReviews(reviewsRes.data.slice(0, 3));
        }
      } catch (err) {
        console.error('Error refreshing homepage data:', err);
      }
    }
    loadHomeData();
  }, []);

  return (
    <div className="space-y-0">
      <SEO
        title="Dkart | Pakistan's Premier Online Store – Cash on Delivery"
        description="Shop trending hair styling tools, personal care epilators, shavers, and smart lifestyle products at Dkart.pk. Express nationwide Cash on Delivery & 7-day warranty."
        canonicalUrl="https://www.dkart.pk/"
        keywords="Dkart, online shopping Pakistan, hair straightener, hot air brush, ladies shaver, callus remover, cash on delivery Pakistan"
      />
      {/* 1. HERO SLIDER */}
      <HeroBanner />

      {/* 2. SHOP BY CATEGORY */}
      <FadeIn>
        <CategorySection categories={categories} />
      </FadeIn>

      {/* 3. BESTSELLERS / FEATURED SECTION */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                <Flame size={14} className="text-dkart-orange" />
                <span>Most Loved in Pakistan</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
                Trending Best Sellers
              </h2>
            </div>

            <Link
              to="/shop?sort=popular"
              className="text-xs sm:text-sm font-semibold text-zinc-900 hover:text-dkart-blue flex items-center gap-1 transition"
            >
              <span>View All Best Sellers</span>
              <ArrowRight size={16} />
            </Link>
          </FadeIn>

          {/* Animated Staggered Product Grid */}
          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. PROMO STRIP WITH COUNTDOWN */}
      <FadeIn>
        <PromoStrip />
      </FadeIn>

      {/* 6. TRUST BUILDING SECTION */}
      <FadeIn>
        <TrustSection />
      </FadeIn>

      {/* 7. REAL PAKISTANI CUSTOMER PHOTO REVIEWS */}
      {featuredReviews.length > 0 && (
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-widest text-dkart-blue">
                Customer Photos & Reviews
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-dkart-charcoal tracking-tight mt-1">
                Real Buyer Reviews From Pakistan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredReviews.map((rev) => {
                const imgs = Array.isArray(rev.images) ? rev.images : [];
                return (
                  <div key={rev.id} className="p-6 rounded-2xl border border-gray-100 bg-[#FBFBFC] shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex text-amber-400 gap-1">
                          {Array.from({ length: rev.rating || 5 }).map((_, s) => (
                            <Star key={s} size={16} fill="currentColor" />
                          ))}
                        </div>
                        {imgs[0] && (
                          <img
                            src={imgs[0]}
                            alt={`Customer photo by ${rev.user_name}`}
                            loading="lazy"
                            className="w-12 h-12 rounded-xl object-cover border border-gray-200"
                          />
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-dkart-charcoal italic leading-relaxed line-clamp-4">
                        "{rev.comment}"
                      </p>
                      {rev.product_slug && (
                        <Link
                          to={`/product/${rev.product_slug}`}
                          className="inline-block text-[11px] font-bold text-dkart-blue hover:underline truncate max-w-full"
                        >
                          {rev.product_title} →
                        </Link>
                      )}
                    </div>
                    <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-dkart-charcoal">{rev.user_name}</h4>
                        <p className="text-[11px] text-gray-500">{rev.city || 'Pakistan'}</p>
                      </div>
                      <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md">
                        Buyer Photo
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
