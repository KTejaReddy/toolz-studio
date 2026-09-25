// src/lib/colors.ts

export const categoryColors: Record<string, { from: string; to: string; shadow: string; border: string; bg: string; text: string }> = {
  'general-ai-assistants': { 
    from: 'from-blue-500', to: 'to-cyan-400', shadow: 'shadow-blue-500/20', border: 'border-blue-500/30', bg: 'bg-blue-500/10', text: 'text-blue-400'
  },
  'ai-coding': { 
    from: 'from-purple-600', to: 'to-indigo-400', shadow: 'shadow-purple-500/20', border: 'border-purple-500/30', bg: 'bg-purple-500/10', text: 'text-purple-400'
  },
  'study-learning': { 
    from: 'from-green-500', to: 'to-emerald-400', shadow: 'shadow-emerald-500/20', border: 'border-emerald-500/30', bg: 'bg-emerald-500/10', text: 'text-emerald-400'
  },
  'pdf-research': { 
    from: 'from-teal-500', to: 'to-cyan-500', shadow: 'shadow-teal-500/20', border: 'border-teal-500/30', bg: 'bg-teal-500/10', text: 'text-teal-400'
  },
  'writing': { 
    from: 'from-orange-500', to: 'to-amber-400', shadow: 'shadow-orange-500/20', border: 'border-orange-500/30', bg: 'bg-orange-500/10', text: 'text-orange-400'
  },
  'data-analysis': { 
    from: 'from-yellow-500', to: 'to-lime-400', shadow: 'shadow-yellow-500/20', border: 'border-yellow-500/30', bg: 'bg-yellow-500/10', text: 'text-yellow-400'
  },
  'image-generation': { 
    from: 'from-pink-500', to: 'to-rose-400', shadow: 'shadow-pink-500/20', border: 'border-pink-500/30', bg: 'bg-pink-500/10', text: 'text-pink-400'
  },
  'video-ai': { 
    from: 'from-red-500', to: 'to-orange-500', shadow: 'shadow-red-500/20', border: 'border-red-500/30', bg: 'bg-red-500/10', text: 'text-red-400'
  },
  'voice-ai': { 
    from: 'from-cyan-500', to: 'to-blue-500', shadow: 'shadow-cyan-500/20', border: 'border-cyan-500/30', bg: 'bg-cyan-500/10', text: 'text-cyan-400'
  },
  'audio-music': { 
    from: 'from-fuchsia-500', to: 'to-pink-500', shadow: 'shadow-fuchsia-500/20', border: 'border-fuchsia-500/30', bg: 'bg-fuchsia-500/10', text: 'text-fuchsia-400'
  },
  'website-builders': { 
    from: 'from-indigo-500', to: 'to-blue-500', shadow: 'shadow-indigo-500/20', border: 'border-indigo-500/30', bg: 'bg-indigo-500/10', text: 'text-indigo-400'
  },
  'uiux': { 
    from: 'from-violet-500', to: 'to-purple-500', shadow: 'shadow-violet-500/20', border: 'border-violet-500/30', bg: 'bg-violet-500/10', text: 'text-violet-400'
  },
  'presentations': { 
    from: 'from-amber-500', to: 'to-yellow-400', shadow: 'shadow-amber-500/20', border: 'border-amber-500/30', bg: 'bg-amber-500/10', text: 'text-amber-400'
  },
  'productivity': { 
    from: 'from-sky-500', to: 'to-blue-400', shadow: 'shadow-sky-500/20', border: 'border-sky-500/30', bg: 'bg-sky-500/10', text: 'text-sky-400'
  },
  'career': { 
    from: 'from-emerald-500', to: 'to-green-400', shadow: 'shadow-emerald-500/20', border: 'border-emerald-500/30', bg: 'bg-emerald-500/10', text: 'text-emerald-400'
  },
  'ai-agents': { 
    from: 'from-slate-500', to: 'to-zinc-400', shadow: 'shadow-slate-500/20', border: 'border-slate-500/30', bg: 'bg-slate-500/10', text: 'text-slate-400'
  },
  'automation': { 
    from: 'from-yellow-400', to: 'to-orange-500', shadow: 'shadow-yellow-500/20', border: 'border-yellow-500/30', bg: 'bg-yellow-500/10', text: 'text-yellow-400'
  },
  'cloud-devops': { 
    from: 'from-blue-600', to: 'to-indigo-500', shadow: 'shadow-blue-500/20', border: 'border-blue-500/30', bg: 'bg-blue-500/10', text: 'text-blue-400'
  },
  'mobile-development': { 
    from: 'from-cyan-600', to: 'to-teal-500', shadow: 'shadow-cyan-500/20', border: 'border-cyan-500/30', bg: 'bg-cyan-500/10', text: 'text-cyan-400'
  },
  'content-creation': { 
    from: 'from-rose-500', to: 'to-pink-500', shadow: 'shadow-rose-500/20', border: 'border-rose-500/30', bg: 'bg-rose-500/10', text: 'text-rose-400'
  },
  // Stage 2 categories
  'local-ai': { 
    from: 'from-lime-500', to: 'to-green-500', shadow: 'shadow-lime-500/20', border: 'border-lime-500/30', bg: 'bg-lime-500/10', text: 'text-lime-400'
  },
  'model-platforms': { 
    from: 'from-sky-600', to: 'to-cyan-500', shadow: 'shadow-sky-500/20', border: 'border-sky-500/30', bg: 'bg-sky-500/10', text: 'text-sky-400'
  },
  'translation': { 
    from: 'from-orange-400', to: 'to-rose-500', shadow: 'shadow-orange-500/20', border: 'border-orange-500/30', bg: 'bg-orange-500/10', text: 'text-orange-400'
  },
  'transcription': { 
    from: 'from-teal-400', to: 'to-emerald-500', shadow: 'shadow-teal-500/20', border: 'border-teal-500/30', bg: 'bg-teal-500/10', text: 'text-teal-400'
  },
  '3d-generation': { 
    from: 'from-indigo-400', to: 'to-fuchsia-500', shadow: 'shadow-indigo-500/20', border: 'border-indigo-500/30', bg: 'bg-indigo-500/10', text: 'text-indigo-400'
  },
  // Stage 3 categories
  'meetings': { 
    from: 'from-blue-400', to: 'to-indigo-500', shadow: 'shadow-blue-500/20', border: 'border-blue-500/30', bg: 'bg-blue-500/10', text: 'text-blue-400'
  },
  'accessibility': { 
    from: 'from-amber-400', to: 'to-yellow-500', shadow: 'shadow-amber-500/20', border: 'border-amber-500/30', bg: 'bg-amber-500/10', text: 'text-amber-400'
  }
};

// Fallback color
export const defaultCategoryColor = { 
  from: 'from-zinc-500', to: 'to-zinc-400', shadow: 'shadow-zinc-500/20', border: 'border-zinc-500/30', bg: 'bg-zinc-500/10', text: 'text-zinc-400'
};

export function getCategoryColors(slug: string) {
  return categoryColors[slug] || defaultCategoryColor;
}
