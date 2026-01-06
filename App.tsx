
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ModuleStatus, EducationalModule, UserStats } from './types';
import { Icons, CATEGORIES } from './constants';
import Calculator from './components/Calculator';
import AIChat from './components/AIChat';
import { generateEducationalContent } from './services/geminiService';

const INITIAL_MODULES: EducationalModule[] = [
  {
    id: 'm1',
    title: 'Psicologia da Riqueza',
    category: 'MINDSET',
    description: 'A reprogramação mental necessária para sair da escassez e dominar o jogo do capital.',
    level: 1,
    status: ModuleStatus.AVAILABLE,
    chapters: [
      { id: 'c1', title: 'Mentalidade de Abundância', summary: 'A base psicológica do enriquecimento.', isCompleted: false },
      { id: 'c2', title: 'Hábitos dos 1%', summary: 'As rotinas que separam o sucesso do fracasso.', isCompleted: false },
      { id: 'c3', title: 'Psicologia do Risco', summary: 'Como lidar com a incerteza sem pânico.', isCompleted: false },
    ],
    icon: 'target'
  },
  {
    id: 'm2',
    title: 'A Engenharia dos Juros',
    category: 'MATH',
    description: 'Dominando a oitava maravilha do mundo e o planejamento financeiro em Kwanza.',
    level: 2,
    status: ModuleStatus.LOCKED,
    chapters: [
      { id: 'c4', title: 'Juros Compostos na Prática', summary: 'O tempo como seu maior aliado.', isCompleted: false },
      { id: 'c5', title: 'Inflação e Proteção no AO', summary: 'Defenda seu poder de compra em Angola.', isCompleted: false },
      { id: 'c6', title: 'Matemática da Liberdade', summary: 'Calculando seu número da independência.', isCompleted: false },
    ],
    icon: 'math'
  },
  {
    id: 'm3',
    title: 'Negócios de Alta Escala',
    category: 'ENTREPRENEURSHIP',
    description: 'Como construir sistemas que geram riqueza enquanto você dorme.',
    level: 3,
    status: ModuleStatus.LOCKED,
    chapters: [
      { id: 'c7', title: 'Modelos de Negócios Exponenciais', summary: 'Saindo do operacional para o estratégico.', isCompleted: false },
      { id: 'c8', title: 'Liderança e Gestão de Elite', summary: 'A arte de gerir talentos e processos.', isCompleted: false },
      { id: 'c9', title: 'Escala e Inovação', summary: 'Crescimento sem limites geográficos.', isCompleted: false },
    ],
    icon: 'briefcase'
  },
  {
    id: 'm4',
    title: 'Mercados e Ativos Reais',
    category: 'INVESTMENTS',
    description: 'Ações, Imóveis e Criptoativos: Onde os grandes investidores alocam capital.',
    level: 4,
    status: ModuleStatus.LOCKED,
    chapters: [
      { id: 'c10', title: 'Estratégias de Longo Prazo', summary: 'Investimento sereno e focado em dividendos.', isCompleted: false },
      { id: 'c11', title: 'Gestão de Portfólio', summary: 'Diversificação inteligente para proteção.', isCompleted: false },
      { id: 'c12', title: 'Antifragilidade Financeira', summary: 'Como lucrar com o caos do mercado.', isCompleted: false },
    ],
    icon: 'trend'
  }
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const menuItems = [
    { path: '/', label: 'Jornada', icon: <Icons.Book /> },
    { path: '/simulador', label: 'Simulador Kz', icon: <Icons.Kwanza /> },
    { path: '/mentor', label: 'Mentor IA', icon: <Icons.Bot /> },
  ];

  return (
    <aside className="fixed bottom-0 left-0 w-full md:top-0 md:h-full md:w-64 bg-slate-900 border-t md:border-t-0 md:border-r border-slate-800 z-50">
      <div className="hidden md:flex p-8 items-center gap-4">
        <div className="w-12 h-12 gold-bg rounded-2xl flex items-center justify-center text-slate-950 font-black text-2xl shadow-[0_0_20px_rgba(212,175,55,0.4)]">P</div>
        <div>
          <h1 className="font-black text-xl gold-text tracking-tighter leading-none">PROSPERITAS</h1>
          <span className="text-[10px] text-slate-500 font-bold tracking-[0.2em]">ELITE MENTOR</span>
        </div>
      </div>
      <nav className="flex md:flex-col justify-around md:justify-start p-3 md:p-6 gap-3">
        {menuItems.map(item => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`flex items-center gap-3 p-4 rounded-2xl transition-all group ${
              location.pathname === item.path 
              ? 'bg-amber-500/15 text-amber-500 border border-amber-500/20 shadow-lg shadow-amber-500/5' 
              : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <div className={`${location.pathname === item.path ? 'scale-110 rotate-3' : 'group-hover:scale-110'} transition-transform`}>
              {item.icon}
            </div>
            <span className="hidden md:inline font-bold text-sm tracking-tight">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

const Dashboard: React.FC<{ 
  modules: EducationalModule[], 
  onSelectChapter: (m: EducationalModule, c: any) => void,
  stats: UserStats
}> = ({ modules, onSelectChapter, stats }) => {
  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase">Painel de <span className="gold-text">Soberania</span></h2>
          <p className="text-slate-500 font-medium text-lg mt-1">Bem-vindo à elite financeira. O conhecimento é seu maior ativo.</p>
        </div>
        <div className="glass-effect p-6 rounded-[2.5rem] flex items-center gap-8 border border-white/5 shadow-2xl">
          <div className="text-center group">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1 group-hover:text-amber-500 transition-colors">Nível</p>
            <p className="text-3xl font-black text-amber-500">{stats.level}</p>
          </div>
          <div className="h-12 w-[1px] bg-slate-800"></div>
          <div className="text-center group">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1 group-hover:text-emerald-500 transition-colors">Prestígio (XP)</p>
            <p className="text-3xl font-black text-emerald-500">{stats.xp.toLocaleString()}</p>
          </div>
          <div className="h-12 w-[1px] bg-slate-800"></div>
          <div className="text-center group">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1 group-hover:text-indigo-500 transition-colors">Classe</p>
            <p className="text-3xl font-black text-indigo-500">{stats.level >= 10 ? 'Elite' : 'Aspirante'}</p>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
        {modules.map((module) => (
          <div 
            key={module.id} 
            className={`relative group rounded-[3rem] p-10 border transition-all duration-700 overflow-hidden ${
              module.status === ModuleStatus.LOCKED 
              ? 'bg-slate-900/20 border-slate-800/40 opacity-40 grayscale pointer-events-none' 
              : 'bg-slate-900/40 border-white/5 hover:border-amber-500/30 hover:bg-slate-900/60 shadow-2xl hover:shadow-amber-500/10'
            }`}
          >
            {module.status === ModuleStatus.LOCKED && (
              <div className="absolute top-10 right-10 text-slate-700 bg-slate-950/80 p-4 rounded-[1.5rem] border border-slate-800 z-10">
                <Icons.Lock />
              </div>
            )}
            
            <div className="flex items-start gap-6 mb-10">
              <div className={`${CATEGORIES[module.category].color} w-16 h-16 rounded-3xl flex items-center justify-center shadow-2xl text-white transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                {module.category === 'MINDSET' && <Icons.Target />}
                {module.category === 'MATH' && <Icons.Zap />}
                {module.category === 'ENTREPRENEURSHIP' && <Icons.Briefcase />}
                {module.category === 'INVESTMENTS' && <Icons.Trend />}
              </div>
              <div>
                <span className="text-[10px] font-black text-amber-500 uppercase tracking-[0.4em] mb-2 block">{CATEGORIES[module.category].label}</span>
                <h3 className="text-3xl font-black text-white mt-1 leading-none">{module.title}</h3>
              </div>
            </div>

            <p className="text-slate-400 text-base leading-relaxed mb-10">{module.description}</p>
            
            <div className="grid grid-cols-1 gap-4">
              {module.chapters.map(chapter => (
                <button 
                  key={chapter.id}
                  disabled={module.status === ModuleStatus.LOCKED}
                  onClick={() => onSelectChapter(module, chapter)}
                  className={`w-full flex items-center justify-between p-6 rounded-[2rem] border transition-all duration-300 text-left group/btn ${
                    chapter.isCompleted 
                    ? 'bg-emerald-500/5 border-emerald-500/20' 
                    : 'bg-slate-950/40 border-white/5 hover:border-amber-500/40 hover:bg-slate-950'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${chapter.isCompleted ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                      {chapter.isCompleted ? <Icons.Check /> : <span className="text-xs font-black">?</span>}
                    </div>
                    <span className={`text-sm font-bold transition-colors ${chapter.isCompleted ? 'text-emerald-500' : 'text-slate-300 group-hover/btn:text-white'}`}>{chapter.title}</span>
                  </div>
                  {!chapter.isCompleted && (
                    <div className="text-slate-700 group-hover/btn:text-amber-500 transition-all transform group-hover/btn:translate-x-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

const ContentReader: React.FC<{ 
  module: EducationalModule, 
  chapter: any, 
  onClose: (completed: boolean) => void 
}> = ({ module, chapter, onClose }) => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const text = await generateEducationalContent(module.title, chapter.title);
        setContent(text || '');
      } catch (err) {
        setContent("Falha ao sincronizar com os servidores Prosperitas. Tente novamente.");
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [module, chapter]);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 overflow-y-auto pt-24 pb-20 scroll-smooth">
      <div className="max-w-4xl mx-auto px-6">
        <div className="fixed top-0 left-0 md:left-64 right-0 h-20 bg-slate-950/90 backdrop-blur-2xl border-b border-white/5 flex items-center px-8 justify-between z-50">
          <div className="flex items-center gap-6">
             <button onClick={() => onClose(false)} className="text-slate-500 hover:text-white transition-all transform hover:scale-110 active:scale-95">
               <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
             </button>
             <div className="hidden sm:block">
               <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">{module.title}</span>
               <p className="text-sm font-bold text-white truncate max-w-[200px]">{chapter.title}</p>
             </div>
          </div>
          <button 
            onClick={() => onClose(true)}
            className="gold-bg text-slate-950 px-8 py-3 rounded-2xl font-black text-xs hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          >
            FINALIZAR MASTERCLASS
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[75vh] space-y-10">
            <div className="relative">
               <div className="w-32 h-32 border-4 border-amber-500/10 rounded-full"></div>
               <div className="absolute inset-0 w-32 h-32 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
               <div className="absolute inset-4 w-24 h-24 border-4 border-emerald-500 border-b-transparent rounded-full animate-spin-slow"></div>
            </div>
            <div className="text-center">
              <h2 className="text-amber-500 font-black text-3xl tracking-tighter uppercase mb-4 animate-pulse">Sincronizando Conhecimento de Elite</h2>
              <p className="text-slate-500 font-medium max-w-sm">Extraindo diretrizes de alta performance financeira dos registros da Prosperitas...</p>
            </div>
          </div>
        ) : (
          <article className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
            <header className="mb-20">
              <div className="flex items-center gap-2 text-amber-500 mb-6">
                 {[1,2,3,4,5].map(i => <Icons.Zap key={i} />)}
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white leading-[0.85] tracking-tighter mb-10">{chapter.title}</h1>
              <div className="flex items-center gap-6 p-8 rounded-[2.5rem] bg-white/5 border border-white/5 shadow-2xl">
                <div className="w-16 h-16 rounded-[1.5rem] gold-bg flex items-center justify-center text-slate-950 shadow-lg"><Icons.Bot /></div>
                <div>
                  <p className="text-slate-100 font-black text-xl">Parecer de Mentor Profissional</p>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em]">IA Mentor Prosperitas v3.1</p>
                </div>
              </div>
            </header>

            <div className="prose prose-invert prose-amber max-w-none mb-24">
              <div className="whitespace-pre-wrap text-xl text-slate-300 leading-relaxed font-medium space-y-10 selection:bg-amber-500/30">
                {content}
              </div>
            </div>

            <div className="p-16 rounded-[4rem] bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 text-center relative overflow-hidden shadow-2xl mb-20 group">
              <div className="absolute -top-10 -right-10 w-60 h-60 bg-white/20 rounded-full blur-[100px] group-hover:scale-150 transition-transform duration-1000"></div>
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-slate-950/20 rounded-full blur-[100px] group-hover:scale-150 transition-transform duration-1000"></div>
              
              <h3 className="text-4xl font-black mb-6 uppercase tracking-tighter">Domínio Consolidado</h3>
              <p className="text-slate-950/90 font-bold mb-12 max-w-xl mx-auto text-lg leading-relaxed">Este capítulo é apenas um tijolo na muralha da sua liberdade. A consistência é o que transforma teoria em riqueza geracional.</p>
              
              <button 
                onClick={() => onClose(true)}
                className="bg-slate-950 text-amber-500 px-16 py-6 rounded-[2.5rem] font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl group-hover:shadow-amber-950/50"
              >
                RESGATAR PRESTÍGIO (+1.500 XP)
              </button>
            </div>
          </article>
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<{ module: EducationalModule, chapter: any } | null>(null);
  const [modules, setModules] = useState<EducationalModule[]>(() => {
    const saved = localStorage.getItem('prosperitas_modules_v2');
    return saved ? JSON.parse(saved) : INITIAL_MODULES;
  });
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('prosperitas_stats_v2');
    return saved ? JSON.parse(saved) : { level: 1, xp: 0, completedModules: 0, streak: 1 };
  });

  useEffect(() => {
    localStorage.setItem('prosperitas_modules_v2', JSON.stringify(modules));
    localStorage.setItem('prosperitas_stats_v2', JSON.stringify(stats));
  }, [modules, stats]);

  const handleCompleteChapter = (moduleId: string, chapterId: string) => {
    const updatedModules = modules.map(m => {
      if (m.id === moduleId) {
        const updatedChapters = m.chapters.map(c => 
          c.id === chapterId ? { ...c, isCompleted: true } : c
        );
        return { ...m, chapters: updatedChapters };
      }
      return m;
    });

    const finalModules = updatedModules.map((m, idx) => {
      if (idx > 0 && updatedModules[idx-1].chapters.every(c => c.isCompleted)) {
        return { ...m, status: ModuleStatus.AVAILABLE };
      }
      return m;
    });

    setModules(finalModules);
    const newXp = stats.xp + 1500;
    setStats(prev => ({
      ...prev,
      xp: newXp,
      level: Math.floor(newXp / 4500) + 1,
      completedModules: finalModules.filter(m => m.chapters.every(c => c.isCompleted)).length
    }));
    setActiveChapter(null);
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100 pb-28 md:pb-10 md:pl-64 selection:bg-amber-500/30 scroll-smooth">
        <Sidebar />
        
        <main className="max-w-7xl mx-auto p-6 md:p-14 lg:p-20">
          <Routes>
            <Route path="/" element={
              <Dashboard 
                modules={modules} 
                stats={stats}
                onSelectChapter={(m, c) => setActiveChapter({ module: m, chapter: c })} 
              />
            } />
            <Route path="/simulador" element={<Calculator />} />
            <Route path="/mentor" element={<AIChat />} />
          </Routes>
        </main>

        {activeChapter && (
          <ContentReader 
            module={activeChapter.module} 
            chapter={activeChapter.chapter} 
            onClose={(completed) => {
              if (completed) {
                handleCompleteChapter(activeChapter.module.id, activeChapter.chapter.id);
              } else {
                setActiveChapter(null);
              }
            }} 
          />
        )}
      </div>
    </HashRouter>
  );
};

export default App;
