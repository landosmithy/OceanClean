
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StripeCheckout from './components/StripeCheckout';
import { DonationTier, DonationStatus, ImpactStory } from './types';
import { generateImpactStory } from './services/geminiService';

const TIERS: DonationTier[] = [
  { id: 't1', amount: 10, label: 'Starter', impact: 'Remove 5lbs of plastic', icon: '🌊' },
  { id: 't2', amount: 25, label: 'Protector', impact: 'Clear a turtle habitat', icon: '🐢' },
  { id: 't3', amount: 50, label: 'Hero', impact: 'Fund a drone survey', icon: '🦅' },
  { id: 't4', amount: 100, label: 'Guardian', impact: 'Clean a mile of beach', icon: '🏖️' },
];

const App: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number>(25);
  const [isCustom, setIsCustom] = useState(false);
  const [status, setStatus] = useState<DonationStatus>(DonationStatus.IDLE);
  const [impactStory, setImpactStory] = useState<ImpactStory | null>(null);
  const [loadingStory, setLoadingStory] = useState(false);

  const handleDonateClick = () => {
    setStatus(DonationStatus.CHECKOUT);
  };

  const handlePaymentSuccess = async () => {
    setStatus(DonationStatus.SUCCESS);
    setLoadingStory(true);
    const story = await generateImpactStory(selectedAmount);
    setImpactStory(story);
    setLoadingStory(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-blue-100/50 rounded-full blur-3xl -z-10 opacity-60"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-full">
              Global Ocean Cleanup Initiative
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-blue-900 mb-8 leading-[1.1]">
              The ocean is calling. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Let's answer together.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-12">
              Every year, 8 million tons of plastic enter our oceans. We’re on a mission to remove it, one pound at a time. Join our global movement today.
            </p>

            {/* Donation Interface */}
            <div className="max-w-4xl mx-auto">
              <div className="glass-card rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-blue-200/50 relative">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      onClick={() => {
                        setSelectedAmount(tier.amount);
                        setIsCustom(false);
                      }}
                      className={`relative p-6 rounded-3xl border-2 transition-all duration-200 group ${
                        selectedAmount === tier.amount && !isCustom
                          ? 'border-blue-500 bg-blue-50/50 shadow-inner'
                          : 'border-slate-100 bg-white hover:border-blue-200 hover:shadow-lg'
                      }`}
                    >
                      <div className="text-3xl mb-2 group-hover:animate-bounce">{tier.icon}</div>
                      <div className="text-lg font-bold text-slate-900">${tier.amount}</div>
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-tighter">{tier.label}</div>
                    </button>
                  ))}
                </div>

                <div className="flex flex-col md:flex-row items-center gap-4 mb-10">
                  <div className="w-full relative">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">$</span>
                    <input
                      type="number"
                      placeholder="Custom Amount"
                      className="w-full pl-12 pr-6 py-5 bg-slate-50 border-none rounded-2xl text-2xl font-bold text-slate-900 focus:ring-4 focus:ring-blue-100 transition"
                      value={isCustom ? selectedAmount : ''}
                      onChange={(e) => {
                        setSelectedAmount(Number(e.target.value));
                        setIsCustom(true);
                      }}
                    />
                  </div>
                  <button 
                    onClick={handleDonateClick}
                    className="w-full md:w-auto px-12 py-5 bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold rounded-2xl shadow-xl shadow-blue-200 transition transform hover:-translate-y-1 active:scale-95 whitespace-nowrap"
                  >
                    Donate ${selectedAmount || 0}
                  </button>
                </div>

                <div className="flex flex-wrap justify-center gap-8 text-sm font-semibold text-slate-400">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Tax Deductible
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    100% Impact
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Secure SSL
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Modal / State */}
        {status === DonationStatus.SUCCESS && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-900/90 backdrop-blur-md">
            <div className="max-w-2xl w-full glass-card rounded-[3rem] p-10 md:p-16 text-center animate-in fade-in slide-in-from-bottom-10 duration-700">
              {loadingStory ? (
                <div className="space-y-6">
                  <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto animate-bounce flex items-center justify-center text-4xl">🌊</div>
                  <h2 className="text-3xl font-bold text-white">Generating your impact report...</h2>
                  <div className="flex justify-center space-x-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse [animation-delay:200ms]"></div>
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse [animation-delay:400ms]"></div>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-32 h-32 bg-green-100 rounded-full mx-auto mb-10 flex items-center justify-center text-6xl shadow-2xl shadow-green-500/20 animate-float">
                    🐚
                  </div>
                  <h2 className="text-4xl font-extrabold text-blue-900 mb-6">{impactStory?.title}</h2>
                  <div className="bg-white/50 rounded-3xl p-8 mb-10 text-xl text-blue-950 leading-relaxed font-medium">
                    {impactStory?.content}
                    <div className="mt-6 pt-6 border-t border-blue-100 text-blue-600 font-bold italic">
                      — Your friend, the {impactStory?.seaCreature}
                    </div>
                  </div>
                  <button 
                    onClick={() => { setStatus(DonationStatus.IDLE); setImpactStory(null); }}
                    className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition shadow-xl"
                  >
                    Keep Saving the Ocean
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Stats Section */}
        <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg className="w-full h-full" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,500 C150,450 350,550 500,500 C650,450 850,550 1000,500 L1000,1000 L0,1000 Z" fill="white" />
            </svg>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              <div>
                <div className="text-5xl font-extrabold mb-2">4.2M+</div>
                <div className="text-blue-200 font-medium uppercase tracking-widest text-sm">Pounds Recovered</div>
              </div>
              <div>
                <div className="text-5xl font-extrabold mb-2">12k+</div>
                <div className="text-blue-200 font-medium uppercase tracking-widest text-sm">Animals Saved</div>
              </div>
              <div>
                <div className="text-5xl font-extrabold mb-2">850</div>
                <div className="text-blue-200 font-medium uppercase tracking-widest text-sm">Cleanups Hosted</div>
              </div>
              <div>
                <div className="text-5xl font-extrabold mb-2">100%</div>
                <div className="text-blue-200 font-medium uppercase tracking-widest text-sm">Transparency</div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Direct Action, Real Change</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">We use advanced technology and community mobilization to stop pollution at the source.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Plastic Interceptors', desc: 'Deploying smart barriers in rivers to stop plastic before it reaches the ocean.', icon: '🚢' },
              { title: 'Beach Operations', desc: 'Mobilizing thousands of volunteers for weekly local beach restoration events.', icon: '🧹' },
              { title: 'Marine Rescue', desc: 'Funding emergency veterinary care for wildlife injured by marine debris.', icon: '🏥' },
            ].map((f, i) => (
              <div key={i} className="p-10 rounded-[2rem] bg-white border border-slate-100 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300">
                <div className="text-4xl mb-6">{f.icon}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Stripe Modal Overlay */}
      {status === DonationStatus.CHECKOUT && (
        <StripeCheckout 
          amount={selectedAmount} 
          onSuccess={handlePaymentSuccess}
          onCancel={() => setStatus(DonationStatus.IDLE)}
        />
      )}

      <footer className="bg-slate-900 py-20 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center space-x-2 grayscale brightness-200">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <span className="text-lg font-black text-white tracking-tight italic">OCEANCLEAN</span>
            </div>
            <div className="flex space-x-12">
              <a href="#" className="hover:text-blue-400 transition">Privacy</a>
              <a href="#" className="hover:text-blue-400 transition">Terms</a>
              <a href="#" className="hover:text-blue-400 transition">Contact</a>
            </div>
            <p className="text-sm">© 2025 OceanClean Foundation. Registered 501(c)(3) Nonprofit.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
