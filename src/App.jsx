import React, { useState } from 'react';
import axios from 'axios';
import { ExternalLink, Loader2 } from 'lucide-react';

const TOPICS = [
  "Array", "String", "Hash Table", "Dynamic Programming", 
  "Math", "Sorting", "Greedy", "Depth-First Search", 
  "Breadth-First Search", "Binary Tree", "Sliding Window", 
  "Graph", "Backtracking", "Two Pointers"
];
const LEVELS = ["Easy", "Medium", "Hard"];

export default function App() {
  const [selectedTags, setSelectedTags] = useState([]);
  const [difficulty, setDifficulty] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const getQuestion = async () => {
  setLoading(true);
  try {
    // This logic converts "Depth-First Search" to "depth-first-search"
    const formattedTags = selectedTags.map(t => 
      t.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-')
    );

    const { data } = await axios.post('/api/random', { 
      tags: formattedTags, 
      difficulty: difficulty.toUpperCase() 
    });
    
    window.open(`https://leetcode.com/problems/${data.titleSlug}/`, '_blank');
  } catch (err) {
    alert("No questions found with these filters.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-black mb-8 text-center text-orange-500 uppercase tracking-widest">Leet-Random</h1>

        <div className="space-y-6">
          <div>
            <p className="text-xs text-zinc-500 mb-3 font-bold uppercase tracking-widest">Difficulty</p>
            <div className="flex gap-2">
              {LEVELS.map(lvl => (
                <button key={lvl} onClick={() => setDifficulty(difficulty === lvl ? "" : lvl)}
                  className={`flex-1 py-2 rounded-xl border transition-all ${difficulty === lvl ? 'border-orange-500 bg-orange-500/10 text-orange-500' : 'border-zinc-800 bg-zinc-800/50 hover:border-zinc-700'}`}>
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-zinc-500 mb-3 font-bold uppercase tracking-widest">Topics</p>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map(tag => (
                <button key={tag} onClick={() => toggleTag(tag)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${selectedTags.includes(tag) ? 'bg-orange-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}>
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <button onClick={getQuestion} disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-400 disabled:bg-zinc-800 text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-orange-500/20">
            {loading ? <Loader2 className="animate-spin" /> : <><ExternalLink size={20} /> Generate Question</>}
          </button>
        </div>
      </div>
    </div>
  );
}