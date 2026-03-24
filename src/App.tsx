/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { 
  Calculator, 
  Heart, 
  Sparkles, 
  User, 
  Info, 
  Moon, 
  Sun,
  RefreshCw,
  ChevronRight,
  Star,
  BookOpen,
  MessageCircle,
  Clock,
  ShieldAlert,
  Search
} from 'lucide-react';
import { calculateAbjad, reduceToSingleDigit } from './lib/abjad';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

type Tab = 'calculator' | 'comprehensive' | 'tashkhees' | 'safai' | 'compatibility' | 'ask' | 'insight';

const KNOWLEDGE_CONTEXT = `
Dunya mein ilm (knowledge) ki beshumaar iqsam hain:
1. Riazi (Mathematical Sciences): Arithmetic (Hisaab), Statistics (Shumariyaat), Algebra, Calculus.
2. Makhfi aur Riwayati Uloom (Mystical): Ilm-ul-Adad (Numerology), Ilm-e-Jafar, Ilm-e-Nujoom (Astrology), Ilm-e-Falakiyat (Astronomy).
3. Roohani Uloom (Spiritual Sciences):
   - Ruqyah (Ilm-e-Shifa): Quranic healing for Jadoo, Nazar, and Jinn.
   - Ilm-ul-Asma: Using Names of Allah (Asma-ul-Husna) for protection and breaking magic.
   - Ilm-ul-Adad (Numerology/Abjad): Diagnosing magic and creating protective Naqsh.
   - Ilm-e-Jafar: Deep science of letters for future insights and breaking hidden influences.
   - Tantra-Mantra ki Kaat: Countering Vedic magic using specific spiritual amliyat.
   - Ilm-e-Amliyat: Duas, chillos, and wazaif to reverse or neutralize magic.
4. Maashi aur Jadeed Uloom (Economic/Tech): Accounting, Actuarial Science, Data Science.
5. Tabai Uloom (Natural): Biology, Physics, Chemistry.
6. Samaji Uloom (Social): Psychology, Economics, Sociology.
7. Deeni Uloom: Islamic/Religious Studies, Philosophy, History.

Always provide answers in Urdu language (Urdu script). 
Use Markdown formatting (bold, bullet points, numbered lists) to make the answer clear and easy to read. 
Break the answer into multiple paragraphs. Do not write everything in one block.

When performing "Tashkhees" (Diagnosis), use ALL these sciences (especially Ilm-e-Jafar and Ilm-ul-Adad) to calculate and explain:
- What is the specific problem? (Masla kya hai?)
- How and Why did it happen? (Kaise aur Kyun?)
- Is it Magic (Jadoo), Evil Eye (Nazar), Tona, Tantar, Mantar or other influences?
- When did it happen? (Kab hua?)
- Who caused it? (Kis ne karwaya?)
- Provide a complete and detailed report in Urdu script with clear headings and paragraphs.

When performing "Safai" or "Kaat" (Cleansing/Breaking Magic):
- Use the person's name and mother's name to calculate the specific spiritual remedy.
- Provide a step-by-step spiritual cleansing process using Ruqyah, Ilm-ul-Asma, and Ilm-e-Amliyat.
- Include specific wazaif (prayers) and methods to neutralize the identified magic or evil eye.
- Explain how to protect oneself in the future.
- The response must be authoritative, compassionate, and strictly in Urdu script.
`;

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('calculator');
  const [name1, setName1] = useState('');
  const [motherName, setMotherName] = useState('');
  const [name2, setName2] = useState('');
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState<{ total: number; single: number } | null>(null);
  const [compatibility, setCompatibility] = useState<string | null>(null);
  const [insight, setInsight] = useState<string>('');
  const [comprehensiveReading, setComprehensiveReading] = useState<string>('');
  const [tashkheesResult, setTashkheesResult] = useState<string>('');
  const [safaiResult, setSafaiResult] = useState<string>('');
  const [chatResponse, setChatResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleCalculate = () => {
    if (!name1) return;
    const total = calculateAbjad(name1);
    const single = reduceToSingleDigit(total);
    setResult({ total, single });
    getGeminiInsight(`Calculate the Ilm-ul-Adad significance for the name "${name1}". Total: ${total}, Single: ${single}. Provide a personality insight in Urdu script with clear paragraphs.`);
  };

  const handleComprehensive = async () => {
    if (!name1) return;
    setLoading(true);
    const total = calculateAbjad(name1);
    const single = reduceToSingleDigit(total);
    
    const prompt = `
      ${KNOWLEDGE_CONTEXT}
      Analyze the name "${name1}" (Abjad: ${total}, Single: ${single}). 
      Provide a comprehensive reading in Urdu script with clear headings for:
      - MAZI (Past)
      - HAAL (Present)
      - MUSTAQBIL (Future)
      Use paragraphs and bullet points.
    `;
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      setComprehensiveReading(response.text || "");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleTashkhees = async () => {
    if (!name1) return;
    setLoading(true);
    const total = calculateAbjad(name1);
    const motherTotal = motherName ? calculateAbjad(motherName) : 0;
    
    const prompt = `
      ${KNOWLEDGE_CONTEXT}
      Perform a "Tashkhees" (Diagnosis) for:
      Name: "${name1}" (Abjad: ${total})
      Mother's Name: "${motherName}" (Abjad: ${motherTotal})
      
      Calculate using Ilm-e-Jafar, Ilm-ul-Adad, and Mathematical logic:
      1. What is the specific problem/masla?
      2. How and Why did it happen?
      3. Is there Jadoo (Magic), Nazar (Evil Eye), or Asraat?
      4. When did it start?
      5. Who is responsible or what is the source?
      6. What is the solution?
      Use clear headings and paragraphs for each point in Urdu script.
    `;
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      setTashkheesResult(response.text || "");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSafai = async () => {
    if (!name1) return;
    setLoading(true);
    const total = calculateAbjad(name1);
    const motherTotal = motherName ? calculateAbjad(motherName) : 0;
    
    const prompt = `
      ${KNOWLEDGE_CONTEXT}
      Perform a "Mukammal Kaat aur Safai" (Complete Spiritual Cleansing) for:
      Name: "${name1}" (Abjad: ${total})
      Mother's Name: "${motherName}" (Abjad: ${motherTotal})
      
      Using all spiritual sciences (Ruqyah, Ilm-ul-Asma, Ilm-ul-Adad, Ilm-e-Jafar, Tantra-Mantra ki Kaat, Ilm-e-Amliyat):
      1. Perform a deep spiritual cleansing (Safai) based on these names.
      2. Provide specific wazaif, prayers, and methods to break (Kaat) any magic or evil eye.
      3. Give a step-by-step guide for the person to follow.
      4. Provide future protection methods.
      The answer MUST be in Urdu script with clear headings and paragraphs.
    `;
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      setSafaiResult(response.text || "");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAsk = async () => {
    if (!question) return;
    setLoading(true);
    const prompt = `
      ${KNOWLEDGE_CONTEXT}
      User Question: "${question}"
      Answer this question comprehensively using all available sciences.
      The answer MUST be in Urdu script. Use paragraphs and formatting.
    `;
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });
      setChatResponse(response.text || "");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getGeminiInsight = async (prompt: string) => {
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `${KNOWLEDGE_CONTEXT}\n${prompt}`,
      });
      setInsight(response.text || "");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8 max-w-5xl mx-auto">
      {/* Header */}
      <header className="text-center mb-10 mt-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <Sparkles className="text-mystic-gold w-8 h-8" />
          <h1 className="text-3xl md:text-5xl font-serif gold-text tracking-widest uppercase">
            Jame-ul-Uloom
          </h1>
          <Sparkles className="text-mystic-gold w-8 h-8" />
        </motion.div>
        <p className="text-white/60 italic font-serif text-lg">
          Riazi, Makhfi aur Jadeed Uloom ka Sangam
        </p>
      </header>

      {/* Navigation */}
      <nav className="flex flex-wrap justify-center gap-2 mb-10">
        {[
          { id: 'calculator', icon: Calculator, label: 'Abjad' },
          { id: 'comprehensive', icon: Clock, label: 'Mazi/Haal' },
          { id: 'tashkhees', icon: ShieldAlert, label: 'Tashkhees' },
          { id: 'safai', icon: RefreshCw, label: 'Safai/Kaat' },
          { id: 'compatibility', icon: Heart, label: 'Compatibility' },
          { id: 'ask', icon: MessageCircle, label: 'Sawal' },
          { id: 'insight', icon: BookOpen, label: 'Uloom' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm ${
              activeTab === tab.id 
                ? 'bg-mystic-gold text-mystic-dark shadow-[0_0_20px_rgba(212,175,55,0.3)]' 
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            <tab.icon size={14} />
            <span className="font-medium">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'calculator' && (
            <motion.div key="calc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mystic-card">
              <h2 className="text-2xl gold-text mb-6 flex items-center gap-2 font-serif">
                <Calculator size={24} /> Naam ka Hisab
              </h2>
              <div className="space-y-6">
                <input 
                  type="text" 
                  value={name1}
                  onChange={(e) => setName1(e.target.value)}
                  placeholder="Naam Likhein..."
                  className="w-full input-field text-right"
                  dir="rtl"
                />
                <button onClick={handleCalculate} className="w-full gold-button">Hisab Lagayein</button>
                {result && (
                  <div className="mt-8 p-6 bg-white/5 rounded-xl border border-mystic-gold/20 text-center">
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="p-4 bg-mystic-dark/50 rounded-lg">
                        <p className="text-xs text-white/40 uppercase">Kul Adad</p>
                        <p className="text-4xl font-serif gold-text">{result.total}</p>
                      </div>
                      <div className="p-4 bg-mystic-dark/50 rounded-lg">
                        <p className="text-xs text-white/40 uppercase">Mufrad Adad</p>
                        <p className="text-4xl font-serif gold-text">{result.single}</p>
                      </div>
                    </div>
                    {loading ? (
                      <RefreshCw className="animate-spin mx-auto text-mystic-gold" />
                    ) : (
                      <div className="text-white/90 text-xl font-serif leading-relaxed text-right prose prose-invert max-w-none" dir="rtl">
                        <Markdown>{insight}</Markdown>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'tashkhees' && (
            <motion.div key="tash" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mystic-card">
              <h2 className="text-2xl gold-text mb-6 flex items-center gap-2 font-serif">
                <ShieldAlert size={24} /> Tashkhees-e-Masail (Diagnosis)
              </h2>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    value={name1}
                    onChange={(e) => setName1(e.target.value)}
                    placeholder="Apna Naam..."
                    className="w-full input-field text-right"
                    dir="rtl"
                  />
                  <input 
                    type="text" 
                    value={motherName}
                    onChange={(e) => setMotherName(e.target.value)}
                    placeholder="Walida ka Naam..."
                    className="w-full input-field text-right"
                    dir="rtl"
                  />
                </div>
                <button onClick={handleTashkhees} className="w-full gold-button flex items-center justify-center gap-2">
                  <Search size={20} /> Tashkhees Karein
                </button>
                {loading && <div className="flex justify-center py-12"><RefreshCw className="animate-spin text-mystic-gold w-10 h-10" /></div>}
                {tashkheesResult && !loading && (
                  <div className="mt-8 p-6 bg-white/5 rounded-xl border border-mystic-gold/20 text-right prose prose-invert max-w-none" dir="rtl">
                    <Markdown>{tashkheesResult}</Markdown>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'safai' && (
            <motion.div key="safai" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mystic-card">
              <h2 className="text-2xl gold-text mb-6 flex items-center gap-2 font-serif">
                <RefreshCw size={24} /> Mukammal Kaat aur Safai (Cleansing)
              </h2>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    value={name1}
                    onChange={(e) => setName1(e.target.value)}
                    placeholder="Apna Naam..."
                    className="w-full input-field text-right"
                    dir="rtl"
                  />
                  <input 
                    type="text" 
                    value={motherName}
                    onChange={(e) => setMotherName(e.target.value)}
                    placeholder="Walida ka Naam..."
                    className="w-full input-field text-right"
                    dir="rtl"
                  />
                </div>
                <button onClick={handleSafai} className="w-full gold-button flex items-center justify-center gap-2">
                  <Sparkles size={20} /> Safai aur Kaat Karein
                </button>
                {loading && <div className="flex justify-center py-12"><RefreshCw className="animate-spin text-mystic-gold w-10 h-10" /></div>}
                {safaiResult && !loading && (
                  <div className="mt-8 p-6 bg-white/5 rounded-xl border border-mystic-gold/20 text-right prose prose-invert max-w-none" dir="rtl">
                    <Markdown>{safaiResult}</Markdown>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'comprehensive' && (
            <motion.div key="comp" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mystic-card">
              <h2 className="text-2xl gold-text mb-6 flex items-center gap-2 font-serif">
                <Clock size={24} /> Mazi, Haal aur Mustaqbil
              </h2>
              <div className="space-y-6">
                <input 
                  type="text" 
                  value={name1}
                  onChange={(e) => setName1(e.target.value)}
                  placeholder="Naam Likhein..."
                  className="w-full input-field text-right"
                  dir="rtl"
                />
                <button onClick={handleComprehensive} className="w-full gold-button">Hisab Lagayein</button>
                {loading && <div className="flex justify-center py-12"><RefreshCw className="animate-spin text-mystic-gold w-10 h-10" /></div>}
                {comprehensiveReading && !loading && (
                  <div className="mt-8 p-6 bg-white/5 rounded-xl border border-mystic-gold/20 text-right prose prose-invert max-w-none" dir="rtl">
                    <Markdown>{comprehensiveReading}</Markdown>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'ask' && (
            <motion.div key="ask" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mystic-card">
              <h2 className="text-2xl gold-text mb-6 flex items-center gap-2 font-serif">
                <MessageCircle size={24} /> Sawal o Jawab
              </h2>
              <div className="space-y-6">
                <textarea 
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Apna sawal likhein..."
                  className="w-full input-field min-h-[120px] text-right"
                  dir="rtl"
                />
                <button onClick={handleAsk} className="w-full gold-button">Jawab Hasil Karein</button>
                {loading && <div className="flex justify-center py-12"><RefreshCw className="animate-spin text-mystic-gold w-10 h-10" /></div>}
                {chatResponse && !loading && (
                  <div className="mt-6 p-6 bg-white/5 rounded-xl border border-mystic-gold/20 text-right prose prose-invert max-w-none" dir="rtl">
                    <Markdown>{chatResponse}</Markdown>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'insight' && (
            <motion.div key="ins" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mystic-card">
              <h2 className="text-2xl gold-text mb-6 flex items-center gap-2 font-serif">
                <BookOpen size={24} /> Uloom ka Khazana
              </h2>
              <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-serif text-lg text-right" dir="rtl">
                <section>
                  <h3 className="gold-text text-2xl">1. Roohani aur Makhfi Uloom (Spiritual Sciences)</h3>
                  <div className="space-y-4 mt-4">
                    <div>
                      <h4 className="text-white font-bold">Ruqyah (Ilm-e-Shifa)</h4>
                      <p>Ye islami tareeqa-e-ilaj hai jo Quran ki aayat aur Masnoon duayon par mabni hai. Ye jadoo, nazar-e-bad aur jinnat ke asraat ko khatam karne ke liye istemal hota hai.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Ilm-ul-Asma</h4>
                      <p>Allah Ta’ala ke mubarak naamon (Asma-ul-Husna) ke khwas aur un ke asraat ka mutaliya. Har naam ki makhsoos taseer hoti hai jo hifazat aur jadoo torne mein madad deti hai.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Ilm-ul-Adad (Numerology)</h4>
                      <p>Huroof ko numbers mein tabdeel kar ke masail ki tashkhees aur hifazati Naqsh banane ka ilm.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Ilm-e-Jafar</h4>
                      <p>Huroof ki roohani quwwat par mabni gehra ilm. Is se makhfi asraat ka pata lagaya jata hai aur masail ka hal nikala jata hai.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Tantra-Mantra ki Kaat</h4>
                      <p>Makhsoos awazoon aur amliyat ke zariye tantar ya mantar ke asraat ko khatam karne ka tareeqa.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Ilm-e-Amliyat</h4>
                      <p>Duayein, chille aur wazaif jo kisi bhi makhsoos maqsad ya jadoo ke asar ko palatne ke liye istemal hotay hain.</p>
                    </div>
                  </div>
                </section>
                <section>
                  <h3 className="gold-text text-2xl">2. Riazi (Mathematical Sciences)</h3>
                  <p>Hisaab (Arithmetic), Shumariyaat (Statistics), Algebra aur Calculus. Ye jadeed dunya ki buniyaad hain.</p>
                </section>
                <section>
                  <h3 className="gold-text text-2xl">3. Jadeed Uloom (Tech & Economics)</h3>
                  <p>Accounting, Actuarial Science aur Data Science. Karobar aur risk ka hisab lagane ke liye.</p>
                </section>
                <section>
                  <h3 className="gold-text text-2xl">4. Tabai aur Samaji Uloom</h3>
                  <p>Physics, Chemistry, Biology, Psychology aur Sociology.</p>
                </section>
              </div>
            </motion.div>
          )}
          
          {activeTab === 'compatibility' && (
            <motion.div key="compat" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mystic-card">
              <h2 className="text-2xl gold-text mb-6 flex items-center gap-2 font-serif">
                <Heart size={24} /> Compatibility Check
              </h2>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" value={name1} onChange={(e) => setName1(e.target.value)} placeholder="Pehla Naam" className="w-full input-field text-right" dir="rtl" />
                  <input type="text" value={name2} onChange={(e) => setName2(e.target.value)} placeholder="Doosra Naam" className="w-full input-field text-right" dir="rtl" />
                </div>
                <button onClick={async () => {
                  setLoading(true);
                  const prompt = `${KNOWLEDGE_CONTEXT}\nAnalyze compatibility between "${name1}" and "${name2}" in Urdu script. Use Markdown for clear formatting.`;
                  try {
                    const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt });
                    setCompatibility(response.text || "");
                  } catch (e) { console.error(e); } finally { setLoading(false); }
                }} className="w-full gold-button">Check Compatibility</button>
                {compatibility && <div className="mt-6 p-6 bg-white/5 rounded-xl border border-mystic-gold/20 text-right prose prose-invert max-w-none" dir="rtl"><Markdown>{compatibility}</Markdown></div>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-20 text-center text-white/30 text-sm pb-8 font-serif">
        <p>© 2026 Jame-ul-Uloom • Mukammal Hisab o Kitab</p>
      </footer>
    </div>
  );
}
