
import React, { useState, useCallback } from 'react';
import { laravelService } from './services/laravelService';
import { geminiService } from './services/geminiService';
import { WorkflowState, ProcessStep } from './types';
import { StepIndicator } from './components/StepIndicator';

const App: React.FC = () => {
  const [state, setState] = useState<WorkflowState>({
    step: 'idle',
    originalArticle: null,
    refinedArticle: null,
    references: [],
  });

  const updateStep = (step: ProcessStep) => setState(prev => ({ ...prev, step }));

  const startWorkflow = useCallback(async () => {
    try {
      // 1. Fetch from Laravel
      updateStep('fetching_laravel');
      const article = await laravelService.fetchLatestArticle();
      setState(prev => ({ ...prev, originalArticle: article }));

      // 2. Google Search & Analysis
      updateStep('searching_google');
      // We combine search, scrape, and analysis into one Gemini session for efficiency
      const { refinedContent, references } = await geminiService.researchAndRewrite(
        article.title, 
        article.content
      );
      
      // 3. Update state with refined data
      updateStep('rewriting');
      
      // Construct the final version with citations
      const citations = references.length > 0 
        ? `\n\n---\n**References & Sources:**\n${references.map(r => `- [${r.title}](${r.uri})`).join('\n')}`
        : "";
      
      const finalContent = refinedContent + citations;

      const refinedArticle = {
        title: article.title, // Keeping title same or optimized
        content: finalContent
      };

      setState(prev => ({ 
        ...prev, 
        refinedArticle, 
        references,
      }));

      // 4. Publish back to Laravel
      updateStep('publishing');
      await laravelService.publishRefinedArticle(refinedArticle);

      updateStep('completed');
    } catch (err: any) {
      console.error(err);
      setState(prev => ({ ...prev, step: 'error', error: err.message || 'An unexpected error occurred.' }));
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="font-bold text-xl tracking-tight text-slate-800">ContentRefine<span className="text-blue-600">.ai</span></h1>
          </div>
          <button 
            onClick={startWorkflow}
            disabled={state.step !== 'idle' && state.step !== 'completed'}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white rounded-full font-semibold transition-colors shadow-sm"
          >
            {state.step === 'idle' ? 'Run Full Automation' : 
             state.step === 'completed' ? 'Run Again' : 'Workflow in Progress...'}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        {/* Progress Section */}
        <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-700">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Automation Pipeline
          </h2>
          <StepIndicator currentStep={state.step} />
          
          {state.step === 'error' && (
            <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 flex items-start gap-3">
              <svg className="w-5 h-5 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-semibold">Workflow Interrupted</p>
                <p className="text-sm opacity-90">{state.error}</p>
                <button 
                  onClick={() => setState(prev => ({ ...prev, step: 'idle' }))}
                  className="mt-2 text-xs font-bold uppercase tracking-wider underline"
                >
                  Reset Workflow
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Content View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Original View */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-500 uppercase text-xs tracking-widest ml-1">Original from Laravel</h3>
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm min-h-[400px]">
              {state.originalArticle ? (
                <>
                  <h4 className="text-2xl font-bold text-slate-800 mb-4">{state.originalArticle.title}</h4>
                  <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {state.originalArticle.content}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-300 space-y-2">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <p>No article loaded yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Refined View */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-blue-600 uppercase text-xs tracking-widest ml-1">Refined & AI-Optimized</h3>
              {state.step === 'completed' && (
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-[10px] font-bold uppercase">Published to API</span>
              )}
            </div>
            <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm min-h-[400px] relative overflow-hidden">
              {state.step !== 'idle' && state.step !== 'fetching_laravel' && state.step !== 'error' ? (
                state.refinedArticle ? (
                  <>
                    <h4 className="text-2xl font-bold text-slate-800 mb-4">{state.refinedArticle.title}</h4>
                    <div className="prose prose-blue max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {state.refinedArticle.content}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full space-y-4">
                    <div className="w-10 h-10 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-slate-400 font-medium">Refining and citing sources...</p>
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-200 space-y-2">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <p>Wait for optimization...</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reference Links Summary */}
        {state.references.length > 0 && (
          <section className="mt-8 bg-slate-800 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Competitor Sources Analyzed</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {state.references.map((ref, idx) => (
                <a 
                  key={idx} 
                  href={ref.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group block p-4 bg-slate-700/50 rounded-xl border border-slate-600 hover:border-blue-400 transition-all"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Top Search Result #{idx + 1}</span>
                    <svg className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <p className="font-semibold text-slate-100 line-clamp-1">{ref.title}</p>
                  <p className="text-xs text-slate-400 mt-1 truncate">{ref.uri}</p>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Floating Action Button for Reset */}
      {state.step === 'completed' && (
        <div className="fixed bottom-8 right-8 animate-bounce">
          <button 
             onClick={() => setState({ step: 'idle', originalArticle: null, refinedArticle: null, references: [] })}
             className="w-14 h-14 bg-white shadow-2xl rounded-full flex items-center justify-center border border-slate-200 text-slate-600 hover:text-blue-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
