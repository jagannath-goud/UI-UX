"use client";

import { useState } from "react";
import { PromptInput } from "@/components/PromptInput";
import Workspace from "@/components/Workspace";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [step, setStep] = useState<'input' | 'workspace'>('input');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  const handleGenerate = async (prompt: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      
      const result = await response.json();
      if (response.ok) {
        setData(result.data);
        setStep('workspace');
      } else {
        alert(result.error || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate PRD");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep('input');
    setData(null);
  };

  const handleRegenerate = () => {
     if(confirm("Regenerating will lose current edits. Continue?")) {
         setStep('input');
     }
  };

  return (
    <main className="min-h-screen relative overflow-hidden font-sans selection:bg-blue-100/50">
      
      {/* 🎨 Background - Premium SaaS Gradient */}
      <div className="fixed inset-0 -z-10 h-full w-full bg-white">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-100/40 blur-[120px]" />
        <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[50%] h-[50%] rounded-full bg-white blur-[80px] opacity-80" />
      </div>

      <AnimatePresence mode="wait">
        
        {step === 'input' && (
          <motion.div 
            key="input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-screen flex flex-col relative z-10"
          >
             {/* Header */}
             <header className="px-8 py-8 flex justify-between items-center max-w-7xl mx-auto w-full">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-xl shadow-gray-900/10 border border-gray-800">
                    U
                  </div>
                  <h1 className="text-lg font-bold tracking-tight text-gray-900">UI&UX design</h1>
                </div>
                <div className="hidden sm:flex gap-6 text-sm font-medium text-gray-500">
                    <span>Research</span>
                    <span>Strategy</span>
                    <span>Design</span>
                </div>
             </header>

             {/* Main Hero Content */}
             <div className="flex-1 flex flex-col justify-center items-center pb-32 px-4 w-full max-w-5xl mx-auto">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.8 }}
                  className="text-center mb-12 max-w-3xl mx-auto"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold uppercase tracking-wider mb-6">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                    AI Product Architect
                  </div>
                  <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-gray-900 leading-[1.1]">
                    Build products <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">faster.</span>
                  </h2>
                  <p className="text-gray-500 text-xl leading-relaxed max-w-2xl mx-auto font-normal">
                    Transform vague ideas into investor-ready PRDs and landing pages in seconds. 
                    Professional, structured, and design-forward.
                  </p>
                </motion.div>

                {/* Input Section */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="w-full"
                >
                  <PromptInput onSubmit={handleGenerate} isLoading={loading} />
                </motion.div>
                
                {/* Footer Badges */}
                <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 0.5, duration: 1 }}
                   className="mt-16 flex gap-8 items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-500"
                >
                   {/* Abstract Logos for "Social Proof" feel */}
                   <div className="h-6 w-20 bg-gray-300 rounded-md"></div>
                   <div className="h-6 w-24 bg-gray-300 rounded-md"></div>
                   <div className="h-6 w-16 bg-gray-300 rounded-md"></div>
                   <div className="h-6 w-20 bg-gray-300 rounded-md"></div>
                </motion.div>
            </div>
          </motion.div>
        )}

        {step === 'workspace' && data && (
          <motion.div 
            key="workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen w-full relative z-10 bg-white"
          >
            <Workspace 
                initialData={data} 
                onReset={handleReset} 
                onRegenerate={handleRegenerate} 
            />
          </motion.div>
        )}

      </AnimatePresence>
    </main>
  );
}
