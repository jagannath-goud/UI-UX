"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Shield, Zap, Target, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

interface WebPreviewProps {
  data: any;
}

export default function WebPreview({ data }: WebPreviewProps) {
  if (!data) return null;

  const features = data.core_features || [];
  const audience = data.target_audience || [];

  return (
    <div className="w-full bg-white text-gray-900 font-sans selection:bg-blue-100 overflow-y-auto h-full">
      
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">
            {data.project_name?.charAt(0) || "P"}
          </div>
          <span className="font-bold text-xl tracking-tight">{data.project_name || "StartupName"}</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-black transition-colors">Features</a>
          <a href="#" className="hover:text-black transition-colors">Solution</a>
          <a href="#" className="hover:text-black transition-colors">Pricing</a>
        </div>
        <button className="bg-black text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all shadow-lg shadow-black/10">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="px-6 pt-20 pb-16 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-full">
            Introducing {data.project_name}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]">
            {data.tagline || "The future of your industry starts here."}
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            {data.solution || "A revolutionary platform designed to solve your biggest challenges with elegant, AI-driven workflows."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-black text-white px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-all shadow-xl shadow-black/20 flex items-center justify-center">
              Start Building Now <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="w-full sm:w-auto bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-all">
              Watch Demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="bg-gray-50 py-24 px-6 border-y border-gray-100">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 tracking-tight">The Problem</h2>
            <p className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-gray-200 pl-6">
              "{data.problem_statement || "Traditional solutions are slow, fragmented, and lack the intelligence needed for modern scaling."}"
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
              <div className="bg-red-50 p-3 rounded-xl h-fit text-red-500"><Shield className="h-6 w-6" /></div>
              <div>
                <h4 className="font-bold mb-1">Outdated Security</h4>
                <p className="text-sm text-gray-500">Old systems leave your data vulnerable to modern threats.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
              <div className="bg-orange-50 p-3 rounded-xl h-fit text-orange-500"><Zap className="h-6 w-6" /></div>
              <div>
                <h4 className="font-bold mb-1">Slow Workflows</h4>
                <p className="text-sm text-gray-500">Manual processes waste 40% of your team's weekly bandwidth.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Core Capabilities</h2>
          <p className="text-gray-500 text-lg">Everything you need to succeed, all in one place.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature: string, idx: number) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                {idx % 3 === 0 ? <Rocket className="h-6 w-6" /> : idx % 3 === 1 ? <Zap className="h-6 w-6" /> : <Shield className="h-6 w-6" />}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">
                Optimized and fully integrated into your core business workflow for maximum efficiency.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Target Audience */}
      <section className="bg-black text-white py-24 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-8">Built for Visionaries</h2>
            <div className="space-y-6">
              {audience.map((person: string, idx: number) => (
                <div key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
                  <Target className="text-blue-400 h-6 w-6" />
                  <span className="text-lg font-medium">{person}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 bg-white/5 rounded-3xl p-10 border border-white/10 backdrop-blur-xl">
             <div className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-4">Revenue Model</div>
             <p className="text-2xl font-medium leading-relaxed">
               {data.monetization_model || "Flexible subscription plans designed for scaling startups."}
             </p>
             <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-gray-700" />)}
                </div>
                <p className="text-gray-400 text-sm italic">Joined by 500+ early adopters this month</p>
             </div>
          </div>
        </div>
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[150px] opacity-20 -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-[150px] opacity-20 -ml-48 -mb-48" />
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center border-t border-gray-100">
        <p className="text-gray-400 text-sm">© 2024 {data.project_name}. All rights reserved. Built with UI&UX design Studio.</p>
      </footer>
    </div>
  );
}
