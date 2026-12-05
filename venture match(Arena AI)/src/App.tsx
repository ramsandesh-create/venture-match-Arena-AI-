import React from 'react';

export default function App() {
  const [activeTab, setActiveTab] = React.useState<'dashboard' | 'founders' | 'investors' | 'videos' | 'matches' | 'nda' | 'feedback'>('dashboard');
  const [selectedVideo, setSelectedVideo] = React.useState<any>(null);
  const [matchSignals, setMatchSignals] = React.useState<any[]>([
    { id: 'm1', sender: 'Sarah Chen', receiver: 'Alex Rivera', status: 'PENDING', message: 'Loved your AI pitch!' },
  ]);
  const [ndaRequests, setNdaRequests] = React.useState<any[]>([
    { id: 'n1', founder: 'Neon Labs', investor: 'Sequoia', status: 'PENDING', video: 'Series A Demo' },
  ]);
  const [notifications, setNotifications] = React.useState(3);

  // Mock data based on Prisma schema
  const founders = [
    { id: 'f1', company: 'Neon Labs', sector: 'AI/ML', stage: 'SERIES_A', ask: 2500000, minCheck: 250000, pitch: 'Building the future of autonomous agents', isPublic: true, videoUrl: 'https://example.com/video1' },
    { id: 'f2', company: 'QuantumForge', sector: 'DeepTech', stage: 'SEED', ask: 850000, minCheck: 100000, pitch: 'Next-gen quantum computing hardware', isPublic: true, videoUrl: 'https://example.com/video2' },
    { id: 'f3', company: 'BioForge', sector: 'BioTech', stage: 'PRE_SEED', ask: 500000, minCheck: 50000, pitch: 'CRISPR-based therapeutics platform', isPublic: false, videoUrl: null },
  ];

  const investors = [
    { id: 'i1', firm: 'Sequoia Capital', ticketMin: 500000, ticketMax: 5000000, stages: ['SERIES_A', 'SERIES_B'], sectors: ['AI/ML', 'DeepTech'], bio: 'Leading early-stage investor in frontier tech' },
    { id: 'i2', firm: 'a16z Bio', ticketMin: 1000000, ticketMax: 10000000, stages: ['SEED', 'SERIES_A'], sectors: ['BioTech'], bio: 'Focused on breakthrough life sciences' },
    { id: 'i3', firm: 'Founders Fund', ticketMin: 250000, ticketMax: 3000000, stages: ['PRE_SEED', 'SEED'], sectors: ['AI/ML'], bio: 'Backing the boldest founders' },
  ];

  const videos = [
    { id: 'v1', title: 'Series A Demo', founder: 'Neon Labs', access: 'INVESTOR_ONLY', views: 124, duration: 184, level: 'AccessLevel.INVESTOR_ONLY' },
    { id: 'v2', title: 'Seed Pitch', founder: 'QuantumForge', access: 'PUBLIC', views: 892, duration: 142, level: 'AccessLevel.PUBLIC' },
    { id: 'v3', title: 'Confidential Deep Dive', founder: 'BioForge', access: 'NDA_PROTECTED', views: 31, duration: 267, level: 'AccessLevel.NDA_PROTECTED' },
  ];

  const feedbackTags = ['STRONG_TEAM', 'LARGE_MARKET', 'INNOVATIVE', 'TRACTION', 'CLEAR_PITCH'];

  const sendInterest = (founder: string) => {
    const newMatch = { id: Date.now().toString(), sender: 'You (Investor)', receiver: founder, status: 'PENDING', message: 'Interested in learning more' };
    setMatchSignals([...matchSignals, newMatch]);
    setNotifications(n => n + 1);
    alert(`Interest signal sent to ${founder}!`);
  };

  const updateMatchStatus = (id: string, status: string) => {
    setMatchSignals(matchSignals.map(m => m.id === id ? { ...m, status } : m));
  };

  const requestNDA = (video: any) => {
    const newNDA = { id: Date.now().toString(), founder: video.founder, investor: 'You', status: 'PENDING', video: video.title };
    setNdaRequests([...ndaRequests, newNDA]);
    alert('NDA request submitted. Awaiting founder approval.');
  };

  const signNDA = (id: string) => {
    setNdaRequests(ndaRequests.map(n => n.id === id ? { ...n, status: 'SIGNED' } : n));
  };

  const submitFeedback = () => {
    alert('Feedback submitted! Tags recorded: STRONG_TEAM, INNOVATIVE');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Top Navigation */}
      <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <span className="font-bold text-xl">VM</span>
              </div>
              <div>
                <div className="font-semibold tracking-tight text-2xl">VentureMatch</div>
                <div className="text-[10px] text-zinc-500 -mt-1">FOUNDER × INVESTOR PLATFORM</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <div className="px-4 py-1.5 rounded-full bg-zinc-900 flex items-center gap-2 text-xs border border-zinc-800">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /> 2,847 active
            </div>
            <div className="relative">
              <button className="p-3 hover:bg-zinc-900 rounded-xl transition-colors" onClick={() => setNotifications(0)}>
                🔔
              </button>
              {notifications > 0 && <div className="absolute -top-1 -right-1 bg-red-500 text-[10px] px-1.5 rounded-full">{notifications}</div>}
            </div>
            <div className="h-9 w-9 rounded-full bg-zinc-800 flex items-center justify-center text-sm border border-zinc-700">JD</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-8 border-t border-zinc-800">
          <div className="flex gap-1 text-sm -mb-px">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'founders', label: 'Founders' },
              { id: 'investors', label: 'Investors' },
              { id: 'videos', label: 'Pitch Videos' },
              { id: 'matches', label: 'Match Signals' },
              { id: 'nda', label: 'NDA Center' },
              { id: 'feedback', label: 'Feedback' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-4 border-b-2 transition-all font-medium ${activeTab === tab.id ? 'border-white text-white' : 'border-transparent text-zinc-400 hover:text-zinc-200'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div>
            <div className="mb-10">
              <div className="text-5xl font-semibold tracking-tighter">Welcome back, Jordan.</div>
              <p className="text-xl text-zinc-400 mt-2">12 new matches and 3 NDA requests this week.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
              {[
                { label: 'Active Founders', value: '1,284', change: '+41' },
                { label: 'Verified Investors', value: '392', change: '+12' },
                { label: 'Videos Watched', value: '8,492', change: '+219' },
                { label: 'Mutual Matches', value: '184', change: '+27' },
              ].map((stat, i) => (
                <div key={i} className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
                  <div className="text-sm text-zinc-500">{stat.label}</div>
                  <div className="text-4xl font-semibold mt-3 tracking-tighter">{stat.value}</div>
                  <div className="text-emerald-400 text-sm mt-1">{stat.change} this week</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
                <div className="font-medium mb-6 flex justify-between">Recent Match Signals <span className="text-xs px-3 py-1 bg-zinc-800 rounded-full">LIVE</span></div>
                {matchSignals.slice(0, 3).map(m => (
                  <div key={m.id} className="flex justify-between items-center py-4 border-t border-zinc-800 text-sm">
                    <div>{m.sender} → {m.receiver}</div>
                    <div className="px-3 py-px text-xs bg-amber-950 text-amber-400 rounded">{m.status}</div>
                  </div>
                ))}
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
                <div className="font-medium mb-6">Platform Activity by Role</div>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between"><span>FOUNDER</span><span className="font-mono">67%</span></div>
                  <div className="h-1.5 bg-zinc-800 rounded"><div className="w-[67%] h-1.5 bg-violet-500 rounded"></div></div>
                  <div className="flex justify-between"><span>INVESTOR</span><span className="font-mono">28%</span></div>
                  <div className="h-1.5 bg-zinc-800 rounded"><div className="w-[28%] h-1.5 bg-fuchsia-500 rounded"></div></div>
                  <div className="flex justify-between"><span>ADMIN</span><span className="font-mono">5%</span></div>
                  <div className="h-1.5 bg-zinc-800 rounded"><div className="w-[5%] h-1.5 bg-emerald-500 rounded"></div></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FOUNDERS */}
        {activeTab === 'founders' && (
          <div>
            <div className="flex justify-between mb-8 items-end">
              <div><div className="text-4xl font-semibold tracking-tight">Discover Founders</div><div className="text-zinc-400">1,284 profiles • 284 public</div></div>
              <div className="text-sm px-4 py-2 border border-zinc-700 rounded-2xl">Filter by Stage • Sector</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {founders.map(f => (
                <div key={f.id} className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl group">
                  <div className="flex justify-between mb-4">
                    <div><div className="font-semibold text-xl">{f.company}</div><div className="text-xs text-zinc-500">{f.sector} • {f.stage}</div></div>
                    <div className={`px-3 h-fit py-px text-xs rounded ${f.isPublic ? 'bg-emerald-900 text-emerald-400' : 'bg-zinc-800'}`}>{f.isPublic ? 'PUBLIC' : 'PRIVATE'}</div>
                  </div>
                  <p className="text-sm text-zinc-400 mb-8 leading-tight">{f.pitch}</p>
                  <div className="flex justify-between text-sm items-center">
                    <div><span className="font-mono text-lg">${(f.ask / 1000000).toFixed(1)}M</span> <span className="text-xs text-zinc-500">ASK</span></div>
                    <button onClick={() => sendInterest(f.company)} className="px-6 py-2 text-xs bg-white text-black hover:bg-zinc-200 active:bg-zinc-300 rounded-2xl font-medium transition">SEND INTEREST</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INVESTORS */}
        {activeTab === 'investors' && (
          <div>
            <div className="text-4xl font-semibold tracking-tight mb-8">Top Investors</div>
            <div className="space-y-4">
              {investors.map(inv => (
                <div key={inv.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl px-9 py-7 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-2xl tracking-tight">{inv.firm}</div>
                    <div className="text-sm text-zinc-400 mt-px">{inv.bio}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xl">${(inv.ticketMin / 1000000).toFixed(1)}M — ${(inv.ticketMax / 1000000).toFixed(1)}M</div>
                    <div className="text-xs text-zinc-500 mt-px">TICKET SIZE • {inv.stages.join(' • ')}</div>
                  </div>
                  <button onClick={() => alert('Profile viewed — investor visibility enabled')} className="px-8 py-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-sm">VIEW PROFILE</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIDEOS */}
        {activeTab === 'videos' && (
          <div>
            <div className="flex items-end justify-between mb-8"><div className="text-4xl font-semibold tracking-tight">Pitch Videos</div><div className="text-sm">Showing {videos.length} of 1,291 videos</div></div>
            <div className="grid md:grid-cols-3 gap-6">
              {videos.map(v => (
                <div key={v.id} onClick={() => setSelectedVideo(v)} className="group cursor-pointer bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-zinc-700">
                  <div className="bg-zinc-950 aspect-video flex items-center justify-center text-6xl">▶︎</div>
                  <div className="p-6">
                    <div className="font-medium tracking-tight">{v.title}</div>
                    <div className="text-sm text-zinc-400">{v.founder} • {v.duration}s • {v.views} views</div>
                    <div className="mt-3 inline-block text-xs px-3 py-px rounded-full bg-zinc-800">{v.access}</div>
                    {v.access === 'NDA_PROTECTED' && <button onClick={(e) => { e.stopPropagation(); requestNDA(v); }} className="ml-2 text-xs border border-zinc-700 px-3 py-px rounded-full hover:bg-zinc-800">Request NDA</button>}
                  </div>
                </div>
              ))}
            </div>
            {selectedVideo && (
              <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60]" onClick={() => setSelectedVideo(null)}>
                <div className="max-w-3xl w-full mx-4 bg-zinc-900 rounded-3xl p-10" onClick={e => e.stopPropagation()}>
                  <div className="text-3xl mb-2 tracking-tight">{selectedVideo.title}</div>
                  <div>By {selectedVideo.founder} • Access: {selectedVideo.access}</div>
                  <div className="my-8 bg-zinc-950 aspect-video flex items-center justify-center text-7xl border border-zinc-800 rounded-2xl">VIDEO PLAYER</div>
                  <button onClick={() => submitFeedback()} className="bg-white text-black px-8 py-3 rounded-2xl">Leave Structured Feedback</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MATCHES */}
        {activeTab === 'matches' && (
          <div>
            <div className="text-4xl font-semibold tracking-tight mb-8">Match Signals</div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl divide-y divide-zinc-800">
              {matchSignals.map((m, idx) => (
                <div key={idx} className="flex items-center justify-between px-9 py-6 text-sm">
                  <div className="font-medium">{m.sender} → {m.receiver}</div>
                  <div className="font-mono text-xs px-4 py-1 bg-zinc-800 rounded">{m.status}</div>
                  <div className="flex gap-2">
                    {m.status === 'PENDING' && <>
                      <button onClick={() => updateMatchStatus(m.id, 'MUTUAL_INTEREST')} className="px-5 py-2 text-xs bg-emerald-600 hover:bg-emerald-500 rounded-2xl">Accept</button>
                      <button onClick={() => updateMatchStatus(m.id, 'REJECTED')} className="px-5 py-2 text-xs bg-zinc-800 hover:bg-zinc-700 rounded-2xl">Reject</button>
                    </>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-xs text-zinc-500">Matches use the MatchStatus enum: PENDING, MUTUAL_INTEREST, REJECTED, WITHDRAWN</div>
          </div>
        )}

        {/* NDA */}
        {activeTab === 'nda' && (
          <div>
            <div className="text-4xl font-semibold tracking-tight mb-8">NDA Agreements</div>
            <div className="space-y-3">
              {ndaRequests.map((n, i) => (
                <div key={i} className="flex items-center bg-zinc-900 border border-zinc-800 px-9 py-6 rounded-3xl justify-between">
                  <div>{n.founder} — {n.video} <span className="text-xs ml-2 text-zinc-500">requested by {n.investor}</span></div>
                  <div className="flex items-center gap-4">
                    <div className={`px-5 py-1 text-xs rounded-full ${n.status === 'SIGNED' ? 'bg-emerald-900 text-emerald-400' : 'bg-amber-900 text-amber-400'}`}>{n.status}</div>
                    {n.status === 'PENDING' && <button onClick={() => signNDA(n.id)} className="text-xs px-6 py-2 bg-white text-black rounded-2xl">SIGN NDA</button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FEEDBACK */}
        {activeTab === 'feedback' && (
          <div className="max-w-xl">
            <div className="text-4xl font-semibold tracking-tight mb-6">Structured Feedback</div>
            <div className="text-zinc-400 mb-10">Investors leave tagged feedback on founder videos using the FeedbackTag enum.</div>
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4">
              {feedbackTags.map((tag, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-zinc-800 pb-3">
                  <div>{tag}</div>
                  <input type="checkbox" className="accent-white" defaultChecked={idx < 3} />
                </div>
              ))}
                  <button onClick={() => submitFeedback()} className="mt-4 bg-white text-black w-full py-4 rounded-2xl font-medium">Submit Feedback</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
