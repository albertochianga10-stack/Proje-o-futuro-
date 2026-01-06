
import React, { useState, useEffect, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getInvestmentSimulationExplanation } from '../services/geminiService';

const Calculator: React.FC = () => {
  const [initial, setInitial] = useState(100000);
  const [monthly, setMonthly] = useState(25000);
  const [rate, setRate] = useState(18);
  const [years, setYears] = useState(20);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loadingExplanation, setLoadingExplanation] = useState(false);

  const data = useMemo(() => {
    const results = [];
    let currentBalance = initial;
    const monthlyRate = Math.pow(1 + rate / 100, 1 / 12) - 1;

    for (let year = 0; year <= years; year++) {
      results.push({
        year,
        balance: Math.round(currentBalance),
        invested: initial + (monthly * 12 * year),
      });

      for (let m = 0; m < 12; m++) {
        currentBalance = (currentBalance + monthly) * (1 + monthlyRate);
      }
    }
    return results;
  }, [initial, monthly, rate, years]);

  const totalBalance = data[data.length - 1].balance;
  const totalInvested = data[data.length - 1].invested;
  const totalInterest = totalBalance - totalInvested;

  const handleExplain = async () => {
    setLoadingExplanation(true);
    try {
      const text = await getInvestmentSimulationExplanation({
        initial, monthly, rate, years, total: `Kz ${totalBalance.toLocaleString()}`
      });
      setExplanation(text);
    } catch (err) {
      setExplanation("O Mentor está processando novos dados de mercado. Tente novamente em breve.");
    } finally {
      setLoadingExplanation(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-3xl font-black gold-text uppercase tracking-tighter">Projeção Patrimonial AO</h3>
          <p className="text-slate-500 font-medium">O poder dos juros compostos em Kwanza (Kz).</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 glass-effect p-8 rounded-3xl space-y-6 border border-white/10 shadow-2xl">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Capital Inicial (Kz)</label>
              <input 
                type="number" 
                value={initial} 
                onChange={(e) => setInitial(Number(e.target.value))}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all font-mono text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Aporte Mensal (Kz)</label>
              <input 
                type="number" 
                value={monthly} 
                onChange={(e) => setMonthly(Number(e.target.value))}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all font-mono text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Rentabilidade Anual (%)</label>
              <input 
                type="number" 
                value={rate} 
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none transition-all font-mono text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Horizonte: <span className="text-amber-500 font-black">{years} anos</span></label>
              <input 
                type="range" min="1" max="50"
                value={years} 
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          </div>

          <button 
            onClick={handleExplain}
            disabled={loadingExplanation}
            className="w-full gold-bg text-slate-950 font-black py-4 rounded-xl hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            {loadingExplanation ? (
              <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
            ) : 'GERAR ANÁLISE ESTRATÉGICA'}
          </button>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-effect p-6 rounded-3xl border-l-4 border-amber-500 shadow-xl">
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Montante Final</p>
              <p className="text-2xl font-black text-white">Kz {totalBalance.toLocaleString()}</p>
            </div>
            <div className="glass-effect p-6 rounded-3xl border-l-4 border-slate-600 shadow-xl">
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Total Investido</p>
              <p className="text-2xl font-black text-slate-400">Kz {totalInvested.toLocaleString()}</p>
            </div>
            <div className="glass-effect p-6 rounded-3xl border-l-4 border-emerald-500 shadow-xl">
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Lucro de Juros</p>
              <p className="text-2xl font-black text-emerald-500">Kz {totalInterest.toLocaleString()}</p>
            </div>
          </div>

          <div className="glass-effect p-8 rounded-3xl h-[400px] shadow-2xl border border-white/5">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="year" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis 
                  stroke="#475569" 
                  fontSize={10} 
                  tickFormatter={(val) => `Kz ${val/1000000}M`} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(value: any) => [`Kz ${value.toLocaleString()}`, "Patrimônio"]}
                />
                <Area type="monotone" dataKey="balance" stroke="#d4af37" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" name="Total" />
                <Area type="monotone" dataKey="invested" stroke="#64748b" strokeWidth={2} fill="#334155" fillOpacity={0.1} name="Investido" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {explanation && (
        <div className="glass-effect p-10 rounded-[2.5rem] animate-in fade-in slide-in-from-bottom-6 duration-700 border border-amber-500/20 shadow-[0_0_50px_rgba(212,175,55,0.05)]">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 gold-bg rounded-2xl flex items-center justify-center text-slate-950 shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 2a10 10 0 0 1 10 10"></path><path d="m16 12 4-4"></path></svg>
            </div>
            <div>
              <h4 className="text-2xl font-black text-white uppercase tracking-tight">Mentoria Estratégica Prosperitas</h4>
              <p className="text-amber-500/70 text-xs font-bold tracking-widest uppercase">Análise de Viabilidade em Kwanza</p>
            </div>
          </div>
          <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed font-medium whitespace-pre-wrap text-lg">
            {explanation}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calculator;
