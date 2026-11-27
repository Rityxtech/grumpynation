import React from 'react';
import { ArrowRight, Sparkles, Users, Trophy, HeartHandshake, Code2, Crown } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AboutPage = () => {
  const { navigateTo } = useShop();

  const founders = [
    {
      name: 'Wilson Wisdom Chibudon',
      alias: 'Mr. Grumps',
      role: 'CEO / Tech Head',
      icon: Code2,
      bio: 'Driving the engineering, digital architecture, and seamless e-commerce experience that powers Grumpy Nation and keeps the brand ahead of the curve.'
    },
    {
      name: 'Ebenezer De Great Obieze Opene',
      alias: 'Face of Grumpy',
      role: 'CEO / Creative & Brand Lead',
      icon: Crown,
      bio: 'Shaping the visual identity, sartorial direction, and unmistakable presence of Grumpy Nation — turning bold ambition into iconic luxury style.'
    }
  ];

  return (
    <div className="min-h-screen py-4 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 space-y-5">
      
      {/* 1. Editorial Hero Split */}
      <section className="bg-white rounded-3xl border border-[#E8E8E4] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 p-6 sm:p-10 xl:p-12 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#EAE9E4] text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold self-start mb-3">
            <Sparkles size={12} />
            <span>The Story of Grumpy Nation</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl xl:text-5xl font-normal text-[#0B0B0B] leading-tight">
            Where Friendship Turns Into a Lifelong Partnership.
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 mt-3.5 leading-relaxed max-w-xl">
            Grumpy Nation defines teamwork and cooperation — a house where friendship evolves into lifelong partnership and everyone has a role. Conceived by two friends driven by one desire to stand out and be Number 1, undying destiny crossed their paths. Together they joined forces to build the Nation, and everyone is welcomed.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => navigateTo('signup')}
              className="h-11 px-6 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-neutral-800 transition-colors flex items-center gap-2"
            >
              <span>Join the Nation</span>
              <ArrowRight size={13} />
            </button>
            <button
              type="button"
              onClick={() => navigateTo('shop')}
              className="h-11 px-6 bg-[#FAF9F6] text-black border border-[#E5E4DE] hover:border-black text-xs font-semibold uppercase tracking-wider rounded-full transition-colors"
            >
              Explore The Collection
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative h-72 sm:h-96 lg:h-auto bg-neutral-900">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85"
            alt="Grumpy Nation Luxury Atelier"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      {/* 2. Meet the Founders */}
      <section className="space-y-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block">
            Leadership &amp; Partnership
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#0B0B0B]">
            The Minds Behind the Nation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {founders.map((founder) => {
            const Icon = founder.icon;
            return (
              <div
                key={founder.name}
                className="bg-white p-6 rounded-2xl border border-[#E8E8E4] flex items-start gap-4 hover:border-black transition-colors"
              >
                <div className="h-12 w-12 rounded-2xl bg-[#0B0B0B] text-[#C8A45D] flex items-center justify-center shrink-0">
                  <Icon size={22} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAF9F6] border border-[#E5E4DE] text-neutral-800 font-semibold">
                      {founder.role}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#C8A45D] font-bold">
                      &ldquo;{founder.alias}&rdquo;
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-normal text-[#0B0B0B]">
                    {founder.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Three Pillars of Grumpy Nation */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E8E4] space-y-2">
          <Users size={20} className="text-[#0B0B0B]" />
          <h3 className="font-display text-xl text-neutral-900">Teamwork &amp; Cooperation</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            In Grumpy Nation, everyone has a role. What began as a bond between two friends grew into a collective built on mutual trust and shared purpose.
          </p>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E8E4] space-y-2">
          <Trophy size={20} className="text-[#C8A45D]" />
          <h3 className="font-display text-xl text-neutral-900">Desire to Be Number 1</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Driven by one shared ambition to stand out, every garment, shoe, and accessory is crafted to command attention without compromise.
          </p>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E8E8E4] space-y-2">
          <HeartHandshake size={20} className="text-emerald-600" />
          <h3 className="font-display text-xl text-neutral-900">Everyone Is Welcomed</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Our doors are open to every dreamer, creator, and patron who shares our standard for excellence. Step in and become part of the Nation.
          </p>
        </div>
      </section>

      {/* 4. Join the Nation CTA Banner */}
      <section className="bg-[#0B0B0B] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] block mb-1">
            Open Invitation
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-normal">
            Everyone Is Welcomed — Join the Nation Now.
          </h2>
          <p className="text-xs text-neutral-300 mt-1">
            Create your account for early access to new capsules, saved pieces, and live order tracking.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigateTo('signup')}
            className="h-11 px-6 bg-white text-black hover:bg-neutral-200 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors flex items-center gap-2"
          >
            <span>Join Now</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </section>

    </div>
  );
};
