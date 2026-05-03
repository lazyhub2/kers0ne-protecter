import React, { useState, useEffect } from 'react';
import { Copy, Upload, Trash2, Plus, Eye, EyeOff, Menu, X } from 'lucide-react';

export default function KersOneProtector() {
  const [scripts, setScripts] = useState([]);
  const [newScript, setNewScript] = useState({ name: '', code: '' });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);
  const [showCode, setShowCode] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('generator');

  useEffect(() => {
    fetchScripts();
  }, []);

  const fetchScripts = async () => {
    try {
      const res = await fetch('/.netlify/functions/scripts');
      if (res.ok) {
        const data = await res.json();
        setScripts(data || []);
      }
    } catch (err) {
      console.error('Failed to fetch scripts:', err);
    }
  };

  const generateId = () => {
    return Math.random().toString(36).substring(2, 10);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!newScript.name || !newScript.code) {
      alert('Fill all fields');
      return;
    }

    setLoading(true);
    try {
      const id = generateId();
      const res = await fetch('/.netlify/functions/upload', {
        method: 'POST',
        body: JSON.stringify({ id, name: newScript.name, code: newScript.code }),
      });

      if (res.ok) {
        const data = await res.json();
        setScripts([data, ...scripts]);
        setNewScript({ name: '', code: '' });
        alert('Script uploaded!');
      }
    } catch (err) {
      console.error('Upload error:', err);
      alert('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this script?')) return;
    try {
      await fetch(`/.netlify/functions/delete?id=${id}`, { method: 'DELETE' });
      setScripts(scripts.filter(s => s.id !== id));
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const copyLoadstring = (id) => {
    const domain = window.location.hostname;
    const loadstring = `loadstring(game:HttpGet("https://${domain}/.netlify/functions/raw?id=${id}"))()`;
    navigator.clipboard.writeText(loadstring);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen font-sans" style={{ background: 'linear-gradient(135deg, #1a0000 0%, #330000 50%, #1a0000 100%)' }}>
      {/* Animated grid background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255, 0, 0, .1) 25%, rgba(255, 0, 0, .1) 26%, transparent 27%, transparent 74%, rgba(255, 0, 0, .1) 75%, rgba(255, 0, 0, .1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 0, 0, .1) 25%, rgba(255, 0, 0, .1) 26%, transparent 27%, transparent 74%, rgba(255, 0, 0, .1) 75%, rgba(255, 0, 0, .1) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px',
          width: '100%',
          height: '100%'
        }} />
      </div>

      {/* Glow orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-red-700 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-red-900/40 backdrop-blur-sm bg-black/20">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-black" style={{
                background: 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                🔒 KERS0NE
              </div>
              <div className="text-xs font-bold text-red-400/70 tracking-widest">PROTECTOR</div>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => setActiveTab('generator')}
                className={`font-bold transition ${activeTab === 'generator' ? 'text-red-400' : 'text-red-300/60 hover:text-red-300'}`}
              >
                GENERATOR
              </button>
              <button
                onClick={() => setActiveTab('scripts')}
                className={`font-bold transition ${activeTab === 'scripts' ? 'text-red-400' : 'text-red-300/60 hover:text-red-300'}`}
              >
                MY SCRIPTS
              </button>
            </nav>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-red-400"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden border-t border-red-900/40 p-4 space-y-3">
              <button
                onClick={() => { setActiveTab('generator'); setMenuOpen(false); }}
                className="block w-full text-left py-2 text-red-300 hover:text-red-400 font-bold"
              >
                GENERATOR
              </button>
              <button
                onClick={() => { setActiveTab('scripts'); setMenuOpen(false); }}
                className="block w-full text-left py-2 text-red-300 hover:text-red-400 font-bold"
              >
                MY SCRIPTS
              </button>
            </div>
          )}
        </header>

        <div className="max-w-6xl mx-auto px-4 py-12">
          {/* Hero */}
          <div className="mb-16 text-center">
            <h1 className="text-6xl md:text-7xl font-black mb-4" style={{
              background: 'linear-gradient(135deg, #ff3333 0%, #ff0000 50%, #cc0000 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.02em'
            }}>
              KERS0NE PROTECTOR
            </h1>
            <p className="text-red-300/80 text-lg font-light mb-2">🔒 Obf Source</p>
            <p className="text-red-400/60 text-sm tracking-widest font-bold">GENERATE LOADSTRING</p>
          </div>

          {/* Tab Content */}
          {activeTab === 'generator' ? (
            <div className="mb-16 p-8 rounded-2xl border border-red-600/30 backdrop-blur-md" style={{ background: 'rgba(30, 0, 0, 0.5)' }}>
              <h2 className="text-3xl font-black text-red-400 mb-8 flex items-center gap-3 uppercase tracking-wider">
                <Plus size={28} /> Generate Loadstring
              </h2>
              <form onSubmit={handleUpload} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-red-300/80 mb-3 uppercase tracking-widest">Script Name</label>
                  <input
                    type="text"
                    value={newScript.name}
                    onChange={(e) => setNewScript({ ...newScript, name: e.target.value })}
                    placeholder="Enter script name..."
                    className="w-full px-4 py-3 bg-black/40 border-2 border-red-600/40 rounded-lg text-red-50 placeholder-red-700/50 focus:outline-none focus:border-red-500/70 focus:ring-2 focus:ring-red-600/30 transition font-mono"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-red-300/80 mb-3 uppercase tracking-widest">Lua Code</label>
                  <textarea
                    value={newScript.code}
                    onChange={(e) => setNewScript({ ...newScript, code: e.target.value })}
                    placeholder="-- Paste your Lua code here"
                    rows={12}
                    className="w-full px-4 py-3 bg-black/40 border-2 border-red-600/40 rounded-lg text-red-50 placeholder-red-700/50 focus:outline-none focus:border-red-500/70 focus:ring-2 focus:ring-red-600/30 transition font-mono text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2 uppercase tracking-wider text-lg"
                >
                  <Upload size={20} />
                  {loading ? 'Uploading...' : 'Upload & Generate'}
                </button>
              </form>
            </div>
          ) : null}

          {/* Scripts List */}
          {activeTab === 'scripts' ? (
            <div>
              <h2 className="text-3xl font-black text-red-400 mb-8 flex items-center gap-3 uppercase tracking-wider">
                MY SCRIPTS ({scripts.length})
              </h2>
              <div className="space-y-5">
                {scripts.length === 0 ? (
                  <div className="text-center py-16 text-red-400/40">
                    <p className="text-lg font-bold">Nada aún...</p>
                  </div>
                ) : (
                  scripts.map((script) => (
                    <div
                      key={script.id}
                      className="p-6 rounded-xl border border-red-600/40 backdrop-blur-md transition hover:border-red-500/70 hover:bg-red-600/5"
                      style={{ background: 'rgba(30, 0, 0, 0.4)' }}
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl font-black text-red-300">{script.name}</h3>
                          <p className="text-red-600/70 text-sm font-mono mt-2 break-all">{script.id}</p>
                        </div>
                        <button
                          onClick={() => handleDelete(script.id)}
                          className="p-2 text-red-500/70 hover:text-red-400 hover:bg-red-600/20 rounded-lg transition flex-shrink-0"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>

                      {/* Code preview */}
                      <div className="mb-5">
                        <button
                          onClick={() => setShowCode({ ...showCode, [script.id]: !showCode[script.id] })}
                          className="flex items-center gap-2 text-red-400/70 hover:text-red-300 text-sm mb-3 transition font-bold"
                        >
                          {showCode[script.id] ? <EyeOff size={16} /> : <Eye size={16} />}
                          {showCode[script.id] ? 'HIDE' : 'SHOW'} CODE
                        </button>
                        {showCode[script.id] && (
                          <div className="max-h-48 overflow-auto bg-black/60 p-4 rounded border border-red-600/30 mb-4">
                            <pre className="text-red-300/70 text-xs font-mono whitespace-pre-wrap break-words">
                              {script.code.substring(0, 800)}
                              {script.code.length > 800 ? '\n\n... (truncated)' : ''}
                            </pre>
                          </div>
                        )}
                      </div>

                      {/* Loadstring */}
                      <div className="p-4 bg-black/60 rounded-lg border border-red-600/30">
                        <p className="text-xs text-red-400/60 mb-2 font-bold uppercase tracking-wider">Loadstring URL:</p>
                        <div className="flex gap-2 flex-col sm:flex-row">
                          <code className="flex-1 text-xs text-red-300 font-mono overflow-auto bg-black/40 p-3 rounded border border-red-600/40 break-all">
                            loadstring(game:HttpGet("https://{window.location.hostname}/.netlify/functions/raw?id={script.id}"))()
                          </code>
                          <button
                            onClick={() => copyLoadstring(script.id)}
                            className={`px-4 py-3 rounded-lg font-bold transition flex items-center gap-2 whitespace-nowrap ${
                              copied === script.id
                                ? 'bg-green-600/40 text-green-300'
                                : 'bg-red-600/30 text-red-300 hover:bg-red-600/50'
                            }`}
                          >
                            <Copy size={16} />
                            {copied === script.id ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
