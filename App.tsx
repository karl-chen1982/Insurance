import React, { useState, useEffect } from 'react';
import { calculatePremiumForAge } from './calculations';
import { Gender, PremiumResult, InsuranceSelection } from './types';

// --- Confetti Effect ---
const ConfettiCanvas = () => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const colors = ['#A8E6CF', '#DCEDC1', '#FFD3B6', '#FFAAA5', '#FF8B94'];
    const p = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10 - Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4,
      rotation: Math.random() * 360,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2
    }));
    setParticles(p);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-fall"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.6}px`,
            backgroundColor: p.color,
            transform: `rotate(${p.rotation}deg)`,
            opacity: 0.8,
            animation: `fall ${p.duration}s linear ${p.delay}s forwards`
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .animate-fall {
          animation-name: fall;
          animation-timing-function: ease-out;
        }
      `}</style>
    </div>
  );
};

// --- Custom Icons ---

const LineIcon = ({ d, color = "currentColor" }: { d: string, color?: string }) => (
  <svg viewBox="0 0 24 24" className={`w-8 h-8 mx-auto mb-3 text-[${color}]`} fill="none" stroke={color} strokeWidth="1.2">
    <path d={d} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Icons = {
  Angel: () => <LineIcon d="M12 4a4 4 0 100 8 4 4 0 000-8z M6 20v-2a6 6 0 0112 0v2 M4 10l-2-2m20 2l2-2" color="#7F7268" />,
  CarCrash: () => <LineIcon d="M14 16H9m10 0h3v-3.15a1 1 0 00-.53-.91l-2.7-1.35a1 1 0 00-1.07.14l-2.7 2.7a1 1 0 01-1.42 0l-2.7-2.7a1 1 0 00-1.07-.14L2.53 11.94a1 1 0 00-.53.91V16h3 M8 6h8" color="#7F7268" />,
  Ribbon: () => <LineIcon d="M12 21.5c-1.5-4-5-8-5-12a5 5 0 1110 0c0 4-3.5 8-5 12z M12 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" color="#7F7268" />,
  HandBandage: () => <LineIcon d="M9 12l2 2 4-4 M6 6h12v12H6z M12 16v2m0-12V4" color="#7F7268" />,
  Wheelchair: () => <LineIcon d="M12 4a2 2 0 110 4 2 2 0 010-4z M12 17a5 5 0 005 5m-5-5a5 5 0 01-5 5m5-5V7h3l2 4 M8 17h8" color="#7F7268" />,
  Fire: () => <LineIcon d="M12 2c0 3-3 5-3 8 0 1.5 1 3 3 4 3 0 5-3 5-6 0-3-2-6-5-6zm0 14c-4.4 0-8 3.6-8 8h16c0-4.4-3.6-8-8-8z" color="#7F7268" />,
  HospitalBed: () => <LineIcon d="M4 12h16M4 16h16 M6 12v-4a2 2 0 012-2h8a2 2 0 012 2v4 M4 18v2m16-2v2 M20 12v6M4 12v6" color="#7F7268" />,
  Scalpel: () => <LineIcon d="M18 6L6 18 M15 3l6 6-3 3-6-6 3-3z M3 21l6-6" color="#7F7268" />,
  Money: () => <LineIcon d="M2 6h20v12H2z M12 12a2 2 0 100-4 2 2 0 000 4z M6 12h.01M18 12h.01" color="#7F7268" />,
  MagnifyingGlass: () => <LineIcon d="M11 11m-8 0a8 8 0 1016 0a8 8 0 10-16 0 M21 21l-4.35-4.35" color="#7F7268" />,
  Crutch: () => <LineIcon d="M9 4a2 2 0 110 4 2 2 0 010-4z M9 18l-1.5 3 M9 8v6 m0 0l-2 4 M9 14h2 M15 4h1a2 2 0 012 2v14a1 1 0 01-2 0V6h-1" color="#7F7268" />
};

// --- Helper Components ---

const Toggle = ({ checked, onChange }: { checked: boolean, onChange: (v: boolean) => void }) => (
  <div 
    className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer ${checked ? 'bg-[#7F7268]' : 'bg-[#E5E5E5]'}`}
    onClick={() => onChange(!checked)}
  >
    <div className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${checked ? 'translate-x-5' : 'translate-x-0'}`}></div>
  </div>
);

const NumberStepper = ({ value, min, max = 99999, step, onChange, unit }: any) => {
  const inc = () => { if (value + step <= max) onChange(value + step); };
  const dec = () => { if (value - step >= min) onChange(value - step); };
  return (
    <div className="flex items-center space-x-2 mt-2">
      <button onClick={dec} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30" disabled={value <= min}>-</button>
      <div className="flex-1 text-center font-medium text-lg text-[#4A4A4A]">{value} <span className="text-xs text-gray-400">{unit}</span></div>
      <button onClick={inc} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30" disabled={value >= max}>+</button>
    </div>
  );
};

const InputCard = ({ title, active, onToggle, children }: any) => (
  <div className={`rounded-xl p-4 border transition-all duration-300 ${active ? 'bg-[#FAF9F6] border-[#DCC8BC] shadow-sm' : 'bg-white border-transparent opacity-80'}`}>
    <div className="flex items-center justify-between mb-2">
      <label className={`text-sm font-medium ${active ? 'text-[#4A4A4A]' : 'text-[#999]'}`}>{title}</label>
      <Toggle checked={active} onChange={onToggle} />
    </div>
    {active && (
      <div className="animate-fade-in pt-2 border-t border-gray-100 mt-2">
        {children}
      </div>
    )}
  </div>
);

interface PremiumModalItem {
  label: string;
  premium: number;
  rateName: string;
}

interface PremiumDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  items: PremiumModalItem[];
}

const PremiumDetailModal = ({ isOpen, onClose, title, items }: PremiumDetailModalProps) => {
  if (!isOpen) return null;

  const total = items.reduce((acc, curr) => acc + curr.premium, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm relative z-50 p-6 animate-fade-in-up">
        <h3 className="text-lg font-bold text-[#4A4A4A] mb-4 text-center border-b pb-2">{title}</h3>
        
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="bg-[#F9F9F9] p-3 rounded-lg">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[#888] text-sm">{item.label}</span>
                <span className="text-base font-medium text-[#4A4A4A]">${Math.round(item.premium).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] text-[#BBB]">費率</span>
                <span className="text-xs font-bold text-[#7F7268]">{item.rateName}</span>
              </div>
            </div>
          ))}

          {items.length > 1 && (
             <div className="flex justify-between items-center pt-2 border-t border-dashed">
               <span className="text-[#4A4A4A] font-bold">總計</span>
               <span className="text-xl font-bold text-[#4A4A4A]">${Math.round(total).toLocaleString()}</span>
             </div>
          )}
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-6 bg-[#4A4A4A] text-white py-3 rounded-xl font-medium text-sm hover:bg-[#333] transition-colors"
        >
          關閉
        </button>
      </div>
    </div>
  );
};

// --- View Components ---

const InputView: React.FC<{ onCalculate: (age: number, gender: Gender, selection: InsuranceSelection) => void }> = ({ onCalculate }) => {
  const [age, setAge] = useState<number | string>(30);
  const [gender, setGender] = useState<Gender>(Gender.MALE);

  // Initial State for 6 Items - Default all OFF
  const [selection, setSelection] = useState<InsuranceSelection>({
    life: { enabled: false, amount: 100 },
    medical: { enabled: false, amount: 5 },
    majorIllness: { enabled: false, amount: 20 },
    accident: { enabled: false, amount: 100 },
    ltc: { enabled: false, amount: 1 },
    cancer: { enabled: false, amount: 10 }
  });

  const handleAgeChange = (val: string) => {
    if (val === '') { setAge(''); return; }
    const num = parseInt(val);
    if (!isNaN(num) && num >= 0 && num <= 80) setAge(num);
  };

  const updateSelection = (key: keyof InsuranceSelection, field: 'enabled' | 'amount', value: any) => {
    setSelection(prev => ({
      ...prev,
      [key]: { ...prev[key], [field]: value }
    }));
  };

  const applyPopularCombo = () => {
    setSelection({
      life: { enabled: false, amount: 10 }, 
      medical: { enabled: true, amount: 30 },
      majorIllness: { enabled: true, amount: 100 },
      accident: { enabled: true, amount: 200 },
      cancer: { enabled: true, amount: 100 },
      ltc: { enabled: false, amount: 1 } 
    });
  };

  const finalAge = typeof age === 'number' ? age : 0;

  return (
    <div className="max-w-lg mx-auto min-h-screen flex flex-col pt-6 pb-20 p-4">
      <div className="bg-white rounded-[2rem] shadow-sm border border-[#E5E5E5] p-6 relative">
        <h1 className="text-xl font-medium text-[#4A4A4A] mb-6 text-center tracking-widest border-b border-gray-100 pb-4">
          各年齡合理保費計算機
        </h1>

        {/* Compact Age & Gender Row */}
        <div className="flex gap-4 mb-8">
           <div className="flex-1 bg-[#F8F8F8] rounded-2xl p-3 flex flex-col justify-center items-center">
              <label className="text-[10px] text-[#AAA] font-bold uppercase tracking-wider mb-1">年齡</label>
              <input 
                type="number" 
                value={age} 
                onChange={(e) => handleAgeChange(e.target.value)}
                className="w-full text-center text-3xl font-light text-[#4A4A4A] bg-transparent outline-none tabular-nums"
                placeholder="30"
              />
           </div>
           <div className="flex-1 bg-[#F8F8F8] rounded-2xl p-1 flex gap-1">
              <button 
                onClick={() => setGender(Gender.MALE)}
                className={`flex-1 rounded-xl text-sm transition-all duration-300 font-bold ${
                  gender === Gender.MALE 
                    ? 'bg-[#DCC8BC] text-white shadow-md' 
                    : 'bg-transparent text-[#AAA] hover:bg-gray-100'
                }`}
              >
                男
              </button>
              <button 
                onClick={() => setGender(Gender.FEMALE)}
                className={`flex-1 rounded-xl text-sm transition-all duration-300 font-bold ${
                  gender === Gender.FEMALE 
                    ? 'bg-[#DCC8BC] text-white shadow-md' 
                    : 'bg-transparent text-[#AAA] hover:bg-gray-100'
                }`}
              >
                女
              </button>
           </div>
        </div>

        {/* 6 Major Items Header */}
        <div className="mb-2">
          <h2 className="text-[#7F7268] font-bold text-center text-sm mb-1">保險必備六大項</h2>
          <p className="text-[#AAA] text-center text-xs">您需要什麼保障?</p>
        </div>

        {/* Popular Combo Button */}
        <div className="mb-6 mt-3 px-2">
           <button 
              onClick={applyPopularCombo}
              className="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-[#9A8B7D] shadow-md hover:opacity-90 active:scale-98 transition-all"
           >
             不懂保險，試算最多人保的組合
           </button>
        </div>

        {/* 6 Grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          
          {/* 1. Life (壽險) */}
          <InputCard title="壽險" active={selection.life.enabled} onToggle={(v: boolean) => updateSelection('life', 'enabled', v)}>
             <NumberStepper 
                value={selection.life.amount} 
                min={10} step={10} unit="萬"
                onChange={(v: number) => updateSelection('life', 'amount', v)} 
             />
             <p className="text-[10px] text-gray-400 mt-2 text-center">最低 10 萬</p>
          </InputCard>

          {/* 2. Medical (醫療實支實付) */}
          <InputCard title="醫療實支" active={selection.medical.enabled} onToggle={(v: boolean) => updateSelection('medical', 'enabled', v)}>
             <NumberStepper 
                value={selection.medical.amount} 
                min={5} max={30} step={5} unit="萬"
                onChange={(v: number) => updateSelection('medical', 'amount', v)} 
             />
          </InputCard>

           {/* 3. Major Illness (重大傷病) */}
           <InputCard title="重大傷病" active={selection.majorIllness.enabled} onToggle={(v: boolean) => updateSelection('majorIllness', 'enabled', v)}>
             <NumberStepper 
                value={selection.majorIllness.amount} 
                min={20} step={10} unit="萬"
                onChange={(v: number) => updateSelection('majorIllness', 'amount', v)} 
             />
             <p className="text-[10px] text-gray-400 mt-2 text-center">最低 20 萬</p>
          </InputCard>

          {/* 4. Accident (意外險) */}
          <InputCard title="意外險" active={selection.accident.enabled} onToggle={(v: boolean) => updateSelection('accident', 'enabled', v)}>
             <NumberStepper 
                value={selection.accident.amount} 
                min={100} max={500} step={100} unit="萬"
                onChange={(v: number) => updateSelection('accident', 'amount', v)} 
             />
          </InputCard>

          {/* 5. LTC (長照) */}
          <InputCard title="長期照顧" active={selection.ltc.enabled} onToggle={(v: boolean) => updateSelection('ltc', 'enabled', v)}>
             <NumberStepper 
                value={selection.ltc.amount} 
                min={1} max={5} step={1} unit="萬/月"
                onChange={(v: number) => updateSelection('ltc', 'amount', v)} 
             />
          </InputCard>

          {/* 6. Cancer (癌症) */}
          <InputCard title="癌症一次金" active={selection.cancer.enabled} onToggle={(v: boolean) => updateSelection('cancer', 'enabled', v)}>
             <NumberStepper 
                value={selection.cancer.amount} 
                min={10} max={500} step={10} unit="萬"
                onChange={(v: number) => updateSelection('cancer', 'amount', v)} 
             />
             <p className="text-[10px] text-gray-400 mt-2 text-center">最低 10 萬</p>
          </InputCard>

        </div>

        <button 
          onClick={() => onCalculate(finalAge, gender, selection)}
          className="w-full bg-[#4A4A4A] text-white py-4 rounded-2xl hover:bg-[#333] transition-all text-sm tracking-widest uppercase font-medium shadow-lg shadow-gray-200 active:scale-[0.98]"
        >
          開始計算
        </button>
      </div>
    </div>
  );
};

const LoadingView = () => (
  <div className="max-w-md mx-auto min-h-[500px] flex flex-col items-center justify-center p-8">
    <div className="w-16 h-16 border-2 border-[#E5E5E5] border-t-[#7F7268] rounded-full animate-spin mb-8"></div>
    <h2 className="text-xl font-medium text-[#4A4A4A] mb-2 tracking-wide">搜尋資料庫商品比對中</h2>
    <p className="text-[#999] text-xs font-light">請稍候...</p>
  </div>
);

// --- Result Logic Helper ---

const getAccidentBenefits = (amt: number, lifeAmt: number) => {
  let res = {
    disability: amt,
    monthly: 1, // 1万
    hospital: 1000,
    burn: 40,
    fracture: 3,
    death: amt + lifeAmt
  };

  if (amt === 200) {
    res = { ...res, monthly: 2, hospital: 1000, burn: 80, fracture: 3 };
  } else if (amt === 300) {
    res = { ...res, monthly: 3, hospital: 1500, burn: 120, fracture: 4.5 };
  } else if (amt === 400) {
    res = { ...res, monthly: 4, hospital: 2000, burn: 160, fracture: 6 };
  } else if (amt === 500) {
    res = { ...res, monthly: 5, hospital: 2000, burn: 200, fracture: 6 };
  }

  return res;
};

// --- Result Components ---

const InfoCard = ({ icon, title, amount, note, isHighlighted = false, onClick }: any) => (
  <div 
    onClick={onClick}
    className={`
      relative h-full flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all cursor-pointer active:scale-95
      ${isHighlighted ? 'border-[#DCC8BC] bg-[#FCFBF9]' : 'border-[#EAEAEA] bg-white'}
      hover:border-[#CCC]
    `}
  >
    <div className="opacity-80 scale-75 mb-2">{icon}</div>
    <div className="w-full">
      <div className="text-xs text-[#888] mb-1 font-medium tracking-wide">{title}</div>
      <div className={`text-lg font-medium tracking-tight whitespace-pre-wrap ${isHighlighted ? 'text-[#8C7B70]' : 'text-[#4A4A4A]'}`}>{amount}</div>
    </div>
    {note && <div className="absolute top-2 right-2 text-[9px] text-[#AAA] bg-[#F5F5F0] px-1.5 py-0.5 rounded-md">{note}</div>}
  </div>
);

const SectionHeader = ({ title }: { title: string }) => (
  <div className="text-center mb-6 mt-2">
    <h3 className="text-sm font-bold text-[#7F7268] tracking-widest uppercase border-b border-[#E0E0E0] pb-2 inline-block px-4">
      {title}
    </h3>
  </div>
);

const ResultView: React.FC<{ age: number; gender: Gender; result: PremiumResult; onReset: () => void }> = ({ age, gender, result, onReset }) => {
  const [modalData, setModalData] = useState<{isOpen: boolean, title: string, items: PremiumModalItem[]}>({
    isOpen: false, title: '', items: []
  });

  const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
  const s = result.selection;
  const b = result.breakdown;
  const r = result.rateNames;
  const cd = result.cancerDetail;
  
  // Calculate specific benefits based on inputs
  const lifeAmt = s.life.enabled ? s.life.amount : 0;
  
  // Accident
  const accAmt = s.accident.enabled ? s.accident.amount : 100;
  const accInfo = getAccidentBenefits(accAmt, lifeAmt);

  // Medical
  const medAmt = s.medical.enabled ? s.medical.amount : 0;
  const medSolace = medAmt > 0 ? (medAmt / 5) * 500 : 0;
  const medWard = medAmt > 0 ? (medAmt / 5) * 500 : 0;
  const medMisc = medAmt; 
  
  // Cancer
  const canAmt = s.cancer.enabled ? s.cancer.amount : 0;
  const canInSitu = canAmt * 500;
  const canLight = canAmt * 1500;
  const canHeavy = canAmt * 10000;

  // LTC
  const ltcAmt = s.ltc.enabled ? s.ltc.amount : 0;
  const ltcType = r.ltc === 'XTC' ? 'XTC' : 'N3A';

  // Helper to open modal
  const handleCardClick = (title: string, premium: number, rateName: string, isCancer: boolean = false) => {
    let items: PremiumModalItem[] = [];
    if (isCancer && cd) {
       // Separate rows for Cancer
       if (cd.fcaPremium > 0) items.push({ label: '癌症定期', premium: cd.fcaPremium, rateName: 'FCA' });
       if (cd.c2Premium > 0) items.push({ label: '癌症終身', premium: cd.c2Premium, rateName: 'C2' });
       if (items.length === 0) items.push({ label: title, premium, rateName }); // Fallback
    } else {
       items.push({ label: title, premium, rateName });
    }
    setModalData({ isOpen: true, title, items });
  };

  return (
    <div className="max-w-4xl mx-auto pb-32 px-4 md:px-8 pt-8 animate-fade-in relative">
      <ConfettiCanvas />
      
      <PremiumDetailModal 
        isOpen={modalData.isOpen} 
        onClose={() => setModalData({...modalData, isOpen: false})} 
        title={modalData.title}
        items={modalData.items}
      />

      {/* Header Result */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-xl text-[#4A4A4A] mb-4 font-light tracking-widest">您這年齡合理保費為</h2>
        <div className="inline-block relative">
           <span className="text-6xl font-light text-[#4A4A4A] tracking-tighter tabular-nums border-b-2 border-[#DCC8BC] px-4 pb-2">
             <span className="text-2xl align-top mr-1 text-[#999]">$</span>
             {fmt(result.totalPremium)}
           </span>
        </div>
        <p className="text-[#999] text-xs mt-6 tracking-wide">
          資料庫比對商品以一年期商品為主
        </p>
        <div className="mt-2 text-xs text-[#BBB] font-light">
          {age} 歲 • {gender === Gender.MALE ? '男性' : '女性'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        
        {/* Section: Life */}
        {s.life.enabled && (
          <div className="flex flex-col">
            <SectionHeader title="壽險保障" />
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 h-32">
                  <InfoCard 
                    icon={<Icons.Angel />} 
                    title="壽險額度" 
                    amount={`${lifeAmt} 萬`} 
                    isHighlighted={true} 
                    onClick={() => handleCardClick('壽險', b.life, r.life)}
                  />
              </div>
            </div>
          </div>
        )}

        {/* Section: Major Illness */}
        {s.majorIllness.enabled && (
          <div className="flex flex-col">
            <SectionHeader title="重大傷病" />
            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 h-32">
                   <InfoCard 
                     icon={<Icons.MagnifyingGlass />} 
                     title="重大傷病一次金" 
                     amount={`${s.majorIllness.amount} 萬`} 
                     isHighlighted={true} 
                     onClick={() => handleCardClick('重大傷病', b.majorIllness, r.majorIllness)}
                   />
                </div>
            </div>
          </div>
        )}

        {/* Section: Medical */}
        {s.medical.enabled && (
          <div className="flex flex-col">
            <SectionHeader title="醫療實支實付" />
            <div className="grid grid-cols-2 gap-4">
               <div className="h-32">
                <InfoCard 
                  icon={<Icons.HospitalBed />} 
                  title="病房費(實支)" 
                  amount={`${medWard}`} 
                  onClick={() => handleCardClick('醫療實支實付', b.medical, r.medical)}
                />
               </div>
               <div className="h-32">
                <InfoCard 
                  icon={<Icons.Money />} 
                  title="住院慰問" 
                  amount={`${medSolace}`} 
                  onClick={() => handleCardClick('醫療實支實付', b.medical, r.medical)}
                />
               </div>
               <div className="col-span-2 h-32">
                  <InfoCard 
                    icon={<Icons.Scalpel />} 
                    title="住院雜費" 
                    amount={`${medMisc} 萬`} 
                    isHighlighted={true} 
                    onClick={() => handleCardClick('醫療實支實付', b.medical, r.medical)}
                  />
               </div>
               <div className="col-span-2 h-32">
                  <InfoCard 
                    icon={<Icons.Scalpel />} 
                    title="門診手術(最高)" 
                    amount="1.5 萬" 
                    onClick={() => handleCardClick('醫療實支實付', b.medical, r.medical)}
                  />
               </div>
            </div>
          </div>
        )}

        {/* Section: Accident */}
        {s.accident.enabled && (
           <div className="flex flex-col md:col-span-2">
             <SectionHeader title="意外保障" />
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="h-32"><InfoCard icon={<Icons.CarCrash />} title="意外身故" amount={`${accInfo.death} 萬`} note={lifeAmt > 0 ? "含壽險" : ""} isHighlighted={true} onClick={() => handleCardClick('意外險', b.accident, r.accident)} /></div>
                <div className="h-32"><InfoCard icon={<Icons.Wheelchair />} title="意外失能" amount={`${accInfo.disability} 萬`} onClick={() => handleCardClick('意外險', b.accident, r.accident)} /></div>
                <div className="h-32"><InfoCard icon={<Icons.Wheelchair />} title="意外失能扶助" amount={`${accInfo.monthly} 萬/月`} onClick={() => handleCardClick('意外險', b.accident, r.accident)} /></div>
                <div className="h-32"><InfoCard icon={<Icons.Fire />} title="重大燒燙傷" amount={`${accInfo.burn} 萬`} onClick={() => handleCardClick('意外險', b.accident, r.accident)} /></div>
                
                <div className="h-32"><InfoCard icon={<Icons.HospitalBed />} title="意外住院增額" amount={`${accInfo.hospital}`} onClick={() => handleCardClick('意外險', b.accident, r.accident)} /></div>
                <div className="h-32"><InfoCard icon={<Icons.HandBandage />} title="骨折醫療" amount={`${accInfo.fracture} 萬`} onClick={() => handleCardClick('意外險', b.accident, r.accident)} /></div>
                <div className="h-32 md:col-span-2"><InfoCard icon={<Icons.HandBandage />} title="意外實支實付" amount="5 萬" onClick={() => handleCardClick('意外險', b.accident, r.accident)} /></div>
             </div>
           </div>
        )}

        {/* Section: Cancer */}
        {s.cancer.enabled && (
          <div className="flex flex-col">
             <SectionHeader title="癌症保障" />
             <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 h-32">
                   <InfoCard icon={<Icons.Ribbon />} title="重度癌症" amount={`$${fmt(canHeavy)}`} isHighlighted={true} onClick={() => handleCardClick('癌症', b.cancer, r.cancer, true)} />
                </div>
                <div className="h-32"><InfoCard icon={<Icons.Ribbon />} title="輕度癌症" amount={`$${fmt(canLight)}`} onClick={() => handleCardClick('癌症', b.cancer, r.cancer, true)} /></div>
                <div className="h-32"><InfoCard icon={<Icons.Ribbon />} title="原位癌症" amount={`$${fmt(canInSitu)}`} onClick={() => handleCardClick('癌症', b.cancer, r.cancer, true)} /></div>
             </div>
          </div>
        )}

        {/* Section: LTC */}
        {s.ltc.enabled && (
          <div className="flex flex-col md:col-span-2">
             <SectionHeader title="長期照顧" />
             {ltcType === 'XTC' ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="col-span-2 h-32"><InfoCard icon={<Icons.Crutch />} title="長期照顧(一次金)" amount={`${ltcAmt * 24} 萬`} isHighlighted={true} onClick={() => handleCardClick('長期照顧', b.ltc, r.ltc)} /></div>
                  <div className="col-span-2 h-32"><InfoCard icon={<Icons.Crutch />} title="長期照顧/每月" amount={`${ltcAmt} 萬`} isHighlighted={true} onClick={() => handleCardClick('長期照顧', b.ltc, r.ltc)} /></div>
                  <div className="h-32"><InfoCard icon={<Icons.Scalpel />} title="住院特定手術" amount={`${(ltcAmt * 1000).toLocaleString()} 元`} onClick={() => handleCardClick('長期照顧', b.ltc, r.ltc)} /></div>
                  <div className="h-32"><InfoCard icon={<Icons.Scalpel />} title="門診特定手術" amount={`${(ltcAmt * 1000).toLocaleString()} 元`} onClick={() => handleCardClick('長期照顧', b.ltc, r.ltc)} /></div>
                </div>
             ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="h-32"><InfoCard icon={<Icons.Wheelchair />} title="疾病失能扶助/年" amount={`${ltcAmt * 12} 萬`} onClick={() => handleCardClick('長期照顧', b.ltc, r.ltc)} /></div>
                  <div className="h-32"><InfoCard icon={<Icons.Wheelchair />} title="意外失能扶助/年" amount={`${ltcAmt * 12} 萬`} onClick={() => handleCardClick('長期照顧', b.ltc, r.ltc)} /></div>
                  <div className="h-32"><InfoCard icon={<Icons.Crutch />} title="長期照顧(一次金)" amount={`${ltcAmt * 6} 萬`} isHighlighted={true} onClick={() => handleCardClick('長期照顧', b.ltc, r.ltc)} /></div>
                  <div className="h-32"><InfoCard icon={<Icons.Crutch />} title="長期照顧/年" amount={`${ltcAmt * 12} 萬`} isHighlighted={true} onClick={() => handleCardClick('長期照顧', b.ltc, r.ltc)} /></div>
                </div>
             )}
          </div>
        )}

      </div>

      <div className="mt-16 text-center">
         <button 
           onClick={onReset}
           className="text-[#999] hover:text-[#666] transition-colors flex items-center justify-center mx-auto gap-2 text-sm tracking-widest uppercase border-b border-transparent hover:border-[#CCC] pb-1"
         >
           <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
           重新計算
         </button>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-[#EEE] py-4 px-4 z-50">
         <div className="max-w-lg mx-auto flex gap-4">
            <button className="flex-1 bg-white border border-[#DDD] text-[#666] py-3 rounded-2xl text-sm hover:bg-[#FAF9F6] transition-colors">
               分享給朋友
            </button>
            <button className="flex-[2] bg-[#4A4A4A] text-white py-3 rounded-2xl text-sm hover:bg-[#333] transition-colors shadow-lg shadow-gray-200">
               索取專屬建議書
            </button>
         </div>
      </div>
    </div>
  );
}

const App = () => {
  const [view, setView] = useState<'input' | 'loading' | 'result'>('input');
  const [resultData, setResultData] = useState<{
    age: number;
    gender: Gender;
    result: PremiumResult;
  } | null>(null);

  const handleCalculate = (age: number, gender: Gender, selection: InsuranceSelection) => {
    setView('loading');
    // Simulate calculation delay 3s
    setTimeout(() => {
      const result = calculatePremiumForAge(gender, age, selection);
      setResultData({ age, gender, result });
      setView('result');
    }, 3000);
  };

  const handleReset = () => {
    setView('input');
    setResultData(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8]">
      {view === 'input' && <InputView onCalculate={handleCalculate} />}
      {view === 'loading' && <LoadingView />}
      {view === 'result' && resultData && (
        <ResultView 
          age={resultData.age} 
          gender={resultData.gender} 
          result={resultData.result} 
          onReset={handleReset} 
        />
      )}
    </div>
  );
};

export default App;