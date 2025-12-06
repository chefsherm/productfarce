'use client';

import React, { useState, useEffect } from 'react';
import { Zap, Bot, TrendingDown, Download, CheckCircle, XCircle, Terminal, Trash2 } from 'lucide-react';

export default function ProductFarce() {
  const [exodusActive, setExodusActive] = useState(false);
  const [exodusStep, setExodusStep] = useState(0);

  const exodusSteps = [
    { text: "Authenticating...", icon: "🔐" },
    { text: "Identifying Bloat...", icon: "🔍" },
    { text: "Draining Data...", icon: "💉" },
    { text: "Incinerating Legacy Code...", icon: "🔥" },
    { text: "You are Free.", icon: "✨" }
  ];

  useEffect(() => {
    if (exodusActive && exodusStep < exodusSteps.length) {
      const timer = setTimeout(() => {
        setExodusStep(exodusStep + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [exodusActive, exodusStep]);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-black to-purple-950 opacity-50"></div>
        
        <nav className="relative z-10 px-6 py-4 flex justify-between items-center border-b border-red-900 border-opacity-30">
          <div className="flex items-center gap-2">
            <Bot className="w-8 h-8 text-red-500" />
            <span className="text-2xl font-bold">ProductFarce</span>
          </div>
          <button className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded font-bold transition-colors">
            EXIT THE FORCE
          </button>
        </nav>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="inline-block px-4 py-2 bg-red-600 bg-opacity-20 border border-red-600 rounded-full text-red-400 text-sm mb-6">
            ZERO EMPLOYEES • INFINITE AUTOMATION
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
            Stop Feeding<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500">
              The Dinosaur
            </span>
          </h1>
          
          <p className="text-2xl text-gray-400 mb-4 max-w-3xl mx-auto">
            CRM is dead. Long live the Agent.
          </p>
          
          <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
            The world's first autonomous CRM. No forms. No implementation. No humans.
            <br />Just AI agents that work while you sleep.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button 
              onClick={() => setExodusActive(true)}
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 rounded-lg font-bold text-lg transition-all transform hover:scale-105"
            >
              <Download className="inline w-5 h-5 mr-2" />
              START EXODUS
            </button>
            <button className="px-8 py-4 bg-white bg-opacity-10 hover:bg-opacity-20 rounded-lg font-bold text-lg transition-all border border-white border-opacity-20">
              Roast My CRM
            </button>
          </div>

          <p className="text-sm text-gray-600">
            Imports Salesforce data in under 60 seconds • No credit card required
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-b from-black to-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why You Are Here</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              You are not frustrated with your team. You are frustrated with software built when people were renting DVDs at Blockbuster.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-red-950 bg-opacity-30 border border-red-900 border-opacity-30 rounded-xl p-6">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-xl font-bold mb-3">6 Months to Launch</h3>
              <p className="text-gray-400">
                While your competitor ships in 60 seconds. Implementation is theft of your time.
              </p>
            </div>

            <div className="bg-red-950 bg-opacity-30 border border-red-900 border-opacity-30 rounded-xl p-6">
              <div className="text-4xl mb-4">💸</div>
              <h3 className="text-xl font-bold mb-3">$200/hr Consultants</h3>
              <p className="text-gray-400">
                To fix problems that should not exist. ProductFarce fixes itself.
              </p>
            </div>

            <div className="bg-red-950 bg-opacity-30 border border-red-900 border-opacity-30 rounded-xl p-6">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3">50-Field Forms</h3>
              <p className="text-gray-400">
                Data entry hell. Our AI agents ingest data automatically.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            The <span className="text-red-500">Farce</span> vs The Dinosaur
          </h2>

          <div className="bg-gradient-to-br from-gray-900 to-black border border-red-900 border-opacity-30 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-red-900 border-opacity-30">
                  <th className="text-left p-6 text-gray-400 font-normal">Feature</th>
                  <th className="text-left p-6">
                    <div className="flex items-center gap-2">
                      <Trash2 className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-500">Salesforce</span>
                    </div>
                  </th>
                  <th className="text-left p-6">
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-red-500" />
                      <span className="text-red-500">ProductFarce</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Setup Time", "6 months + Consultants", "60 seconds + AI Import"],
                  ["Interface", "1990s Tabs & Forms", "Generative / Conversational"],
                  ["Data Entry", "Manual input hell", "Autonomous scraping"],
                  ["Maintenance", "Admin required ($120k/yr)", "Self-healing code (Free)"],
                  ["Support", "Ticket queue purgatory", "AI fixes bugs instantly"],
                  ["Headcount", "70,000+", "0"]
                ].map(([feature, old, newer], i) => (
                  <tr key={i} className="border-b border-red-900 border-opacity-20">
                    <td className="p-6 text-gray-400">{feature}</td>
                    <td className="p-6 text-gray-500">
                      <div className="flex items-start gap-2">
                        <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                        <span>{old}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{newer}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-black to-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">The ProductFarce Commandments</h2>
            <p className="text-xl text-gray-400">A CRM is not a tool you use. It is an agent that works for you.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "No Forms",
                desc: "If a human has to fill out 50 fields, we failed. Data is ingested, not typed.",
                icon: "📝"
              },
              {
                title: "No Implementation",
                desc: "Onboarding takes 60 seconds, not 6 months. Login with Salesforce and we will move your furniture.",
                icon: "⚡"
              },
              {
                title: "No Sales Reps",
                desc: "The product sells itself. We do not have a sales team to upsell you addons you do not need.",
                icon: "🤖"
              },
              {
                title: "No Ticket Queues",
                desc: "Support is instant. The LLM that wrote the code fixes the bugs. In production. Right now.",
                icon: "🔧"
              }
            ].map((item, i) => (
              <div key={i} className="bg-red-950 bg-opacity-20 border border-red-900 border-opacity-30 rounded-xl p-8">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {exodusActive && (
        <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 p-6">
          <div className="max-w-2xl w-full bg-gray-900 rounded-xl border-2 border-red-600 overflow-hidden">
            <div className="bg-black px-4 py-3 flex items-center gap-2 border-b border-red-900">
              <Terminal className="w-5 h-5 text-red-500" />
              <span className="font-mono text-sm">exodus_protocol.sh</span>
            </div>
            <div className="p-8 font-mono text-sm space-y-4">
              {exodusSteps.map((step, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 transition-opacity ${
                    i <= exodusStep ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  <span className="text-2xl">{step.icon}</span>
                  <span className={i === exodusStep ? 'text-red-400' : 'text-gray-400'}>
                    {step.text}
                  </span>
                  {i < exodusStep && (
                    <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                  )}
                </div>
              ))}
              
              {exodusStep >= exodusSteps.length && (
                <div className="mt-8 pt-8 border-t border-red-900">
                  <button
                    onClick={() => {
                      setExodusActive(false);
                      setExodusStep(0);
                    }}
                    className="w-full py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 rounded font-bold transition-all"
                  >
                    Close Terminal
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="bg-black py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            The <span className="text-red-500">Vampire Attack</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            We make leaving Salesforce effortless. One click. One minute. One less dinosaur.
          </p>

          <div className="bg-gradient-to-br from-red-950 to-black border border-red-900 border-opacity-50 rounded-xl p-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="text-4xl">🦕</div>
              <TrendingDown className="w-8 h-8 text-red-500" />
              <div className="text-4xl">🤖</div>
            </div>
            <h3 className="text-2xl font-bold mb-4">The Exodus Button</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Login with Salesforce OAuth. Our AI sucks out all your data, cleans the mess their consultants left behind, 
              rebuilds your business logic automatically, and generates your cancellation letter.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 rounded-lg font-bold text-lg transition-all transform hover:scale-105">
              <Download className="inline w-5 h-5 mr-2" />
              Initiate Exodus
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-black to-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Pricing That Is Not a Farce</h2>
            <p className="text-xl text-gray-400">
              No per-seat robbery. No hidden fees. No contact sales BS.
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-950 to-black border-2 border-red-600 rounded-xl p-12 text-center">
            <div className="text-6xl font-black mb-4">$499</div>
            <div className="text-2xl text-gray-400 mb-8">/month per company</div>
            
            <div className="space-y-3 mb-8 text-left max-w-md mx-auto">
              {[
                "Unlimited seats",
                "Unlimited AI agents",
                "Unlimited data",
                "Self-healing infrastructure",
                "Zero humans to upsell you"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <button className="px-10 py-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 rounded-lg font-bold text-lg transition-all transform hover:scale-105">
              Start 30-Day Trial
            </button>
            
            <p className="text-sm text-gray-500 mt-6">
              No credit card. No sales call. No bullshit.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-black py-20 border-t border-red-900 border-opacity-30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Stop Debugging.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
              Start Automating.
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Join the revolution. Zero employees. Infinite automation.
          </p>
          <button className="px-10 py-5 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 rounded-lg font-bold text-xl transition-all transform hover:scale-105">
            EXIT THE FORCE →
          </button>
        </div>
      </div>

      <footer className="bg-black py-8 border-t border-red-900 border-opacity-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-red-500" />
              <span className="font-bold">ProductFarce</span>
            </div>
            <p className="text-gray-600 text-sm">
              © 2025 ProductFarce • Built by AI • Maintained by AI • Zero Humans Harmed
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
