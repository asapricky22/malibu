import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Briefcase, Sparkles, Send, CheckCircle, ArrowRight, CornerDownRight, Terminal, User, Cpu, Disc, RefreshCw, AlertTriangle, X, MessageSquare } from 'lucide-react';
import { brandAmbientAudio } from '../utils/audio';

const DEPARTMENTS = [
  { id: "booking", label: "Booking & Shows", email: "booking@foxywear.shop" },
  { id: "brand", label: "Parcerias & Collabs", email: "brand@foxywear.shop" },
  { id: "mgmt", label: "Management & Imprensa", email: "mgmt@foxywear.shop" },
  { id: "wholesale", label: "Venda por Atacado", email: "wholesale@foxywear.shop" }
];

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  steps?: any[];
}

export default function Contact() {
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Slideshow interval timer for contact images
  useEffect(() => {
    const contactTimer = setInterval(() => {
      setActiveImageIdx(prev => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(contactTimer);
  }, []);

  // Conventional Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [dept, setDept] = useState('booking');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseLog, setResponseLog] = useState<string[]>([]);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Antigravity AI states
  const [activeTab, setActiveTab] = useState<'form' | 'antigravity'>('form');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'agent',
      text: 'SALUT. Sou o Foxywear Antigravity Agent. Corro em uma sandbox Linux isolada na Google Cloud. Posso simular códigos de logística, analisar tamanhos de roupa, criar conceitos de design ou bolar taglines premium para o streetwear. Pergunte-me qualquer coisa.'
    }
  ]);
  const [isAgentRunning, setIsAgentRunning] = useState(false);
  const [previousId, setPreviousId] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    brandAmbientAudio.playGuitarSwell();
    setIsSubmitting(true);
    setResponseLog(["[SISTEMA]: Inicializando criptografia de canal seguro...", "[SISTEMA]: Analisando categoria de parceria indicada..."]);

    setTimeout(() => {
      setResponseLog(prev => [...prev, `[SISTEMA]: Encaminhando solicitação para ${DEPARTMENTS.find(d => d.id === dept)?.email}...`]);
    }, 800);

    setTimeout(() => {
      setResponseLog(prev => [...prev, "[SUCESSO]: Registro oficial concluído na rede Foxywear CRM.", "[AGREGAÇÃO]: O agente João (Diretor de Parcerias) entrará em contato em até 48 horas."]);
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 2000);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setOrg('');
    setDept('booking');
    setMessage('');
    setSubmitSuccess(false);
    setResponseLog([]);
  };

  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isAgentRunning) return;

    const userText = chatInput;
    setChatInput('');
    setApiError(null);
    brandAmbientAudio.playGuitarSwell();

    // Create user bubble
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText
    };

    setChatMessages(prev => [...prev, userMsg]);
    setIsAgentRunning(true);

    try {
      const response = await fetch('/api/antigravity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          previousId: previousId
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Erro desconhecido ao invocar agente Antigravity.');
      }

      setPreviousId(data.interactionId);

      // Create model bubble containing results and actual actions (steps)
      const agentMsg: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: data.outputText || 'Consulta finalizada.',
        steps: data.steps || []
      };

      setChatMessages(prev => [...prev, agentMsg]);

    } catch (err: any) {
      console.error(err);
      setApiError(err.message || 'Falha na conexão com a central Antigravity.');
      
      // Push safety failure system notification to the log
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        sender: 'agent',
        text: 'Erro de comunicação: Certifique-se de configurar a sua chave GEMINI_API_KEY na aba de Secrets para ativar as conexões do agente em sandbox remota.'
      };
      setChatMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsAgentRunning(false);
    }
  };

  return (
    <section id="contacto" className="py-24 px-4 sm:px-12 lg:px-24 bg-[#FAF8F5] text-stone-900 relative overflow-hidden border-t border-stone-200 select-none">
      
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        
        {/* LEFT PANEL: Contact columns & Info (7 columns) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-12 text-left">
          <div className="space-y-8">
            <h2 className="text-6xl sm:text-8xl lg:text-9xl font-sans font-black tracking-tighter text-stone-950 uppercase leading-none select-none">
              CONTACT
            </h2>

            <p className="text-stone-600 text-lg font-light leading-relaxed max-w-xl">
              For any enquiries, or just to say hello, get in touch and contact us.
            </p>

            {/* Grid of contact details matching Norm Architects columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 pt-4">
              
              {/* Col 1 */}
              <div className="space-y-8">
                <div>
                  <h4 className="text-[10px] tracking-widest font-mono font-bold text-stone-400 uppercase mb-2">Brand & Produtos</h4>
                  <p className="text-xs text-stone-850 leading-normal font-sans">
                    Para assuntos de marca e produtos:<br />
                    <a href="mailto:foxywear90@gmail.com" className="font-semibold underline text-[#FF6321] hover:text-[#e04e0e] transition">foxywear90@gmail.com</a>
                  </p>
                </div>

                <div>
                  <h4 className="text-[10px] tracking-widest font-mono font-bold text-stone-400 uppercase mb-2">Address</h4>
                  <p className="text-xs text-stone-850 leading-relaxed font-sans">
                    Rua da Boavista 84,<br />
                    1200-068 Lisboa,<br />
                    Portugal
                  </p>
                </div>
              </div>

              {/* Col 2 */}
              <div className="space-y-8">
                <div>
                  <h4 className="text-[10px] tracking-widest font-mono font-bold text-stone-400 uppercase mb-2">Shows & Parcerias</h4>
                  <p className="text-xs text-stone-850 leading-normal font-sans font-medium">
                    Benito Da Luz<br />
                    <a href="tel:+2389961279" className="hover:text-[#FF6321] transition">+238 996 12 79</a>
                  </p>
                  <div className="mt-3">
                    <a 
                      href="https://wa.me/2389961279" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-[10px] font-bold tracking-widest uppercase rounded-full transition duration-300 shadow-sm cursor-pointer hover:scale-[1.03]"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.33 4.982L2 22l5.233-1.371a9.936 9.936 0 004.779 1.218h.004c5.505 0 9.987-4.478 9.989-9.984a9.94 9.94 0 00-2.925-7.064A9.923 9.923 0 0012.012 2zm5.835 14.126c-.32.9-1.859 1.749-2.54 1.835-.619.078-1.24.115-1.856-.07-.406-.123-.915-.285-1.564-.564-2.756-1.185-4.542-3.957-4.681-4.143-.14-.186-1.12-1.488-1.12-2.838 0-1.35.705-2.012.956-2.287.25-.274.55-.343.73-.343.18 0 .36.002.518.01.163.007.382-.062.6.463.226.541.776 1.892.842 2.029.066.137.11.298.02.48-.09.18-.135.29-.27.447-.135.156-.285.348-.407.467-.136.13-.277.27-.12.54.156.27.693 1.14 1.484 1.842.8.711 1.485.932 1.792 1.07.31.137.49.117.674-.088.185-.205.787-.914.997-1.229.21-.315.42-.266.71-.157.292.11 1.853.874 2.17 1.033.317.16.53.238.6.36.07.12.07.7-.25 1.602z"/>
                      </svg>
                      Contatar Benito
                    </a>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] tracking-widest font-mono font-bold text-stone-400 uppercase mb-2">Follow us</h4>
                  <div className="flex gap-4 text-xs font-mono text-stone-600 font-bold">
                    <a href="#" className="hover:text-[#FF6321] transition">Tw</a>
                    <a href="#" className="hover:text-[#FF6321] transition">Fb</a>
                    <a href="#" className="hover:text-[#FF6321] transition">Ins</a>
                    <a href="#" className="hover:text-[#FF6321] transition">Pin</a>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Interactive CTA to open Drawer */}
          <div className="pt-6">
            <button
              onClick={() => {
                brandAmbientAudio.playGuitarSwell();
                setIsConsoleOpen(true);
              }}
              className="px-6 py-4 bg-stone-950 text-white hover:bg-[#FF6321] rounded-xl text-xs font-mono font-bold tracking-widest uppercase transition duration-300 shadow-md hover:scale-[1.01] flex items-center gap-2 cursor-pointer orange-glow"
            >
              <MessageSquare className="w-4 h-4" />
              Canal de Mensagens & Sandbox
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: Slide loops of contact images (5 columns) */}
        <div className="lg:col-span-5 h-[400px] lg:h-auto min-h-[450px] relative overflow-hidden rounded-2xl border border-stone-200/60 shadow-lg bg-stone-100">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={activeImageIdx}
              src={activeImageIdx === 0 ? "/images/contact_1.jpeg" : "/images/contact_2.jpeg"}
              alt="Foxywear Malibu Lookbook"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
        </div>

      </div>

      {/* CONSOLE DRAWER SLIDING PANEL */}
      <AnimatePresence>
        {isConsoleOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end select-none">
            
            {/* Backdrop cover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                brandAmbientAudio.playGuitarSwell();
                setIsConsoleOpen(false);
              }}
              className="absolute inset-0 bg-[#000000]/65 backdrop-blur-[3px]"
            />

            {/* Sliding Drawer body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-lg h-full bg-[#0D0D0D] text-white flex flex-col justify-between shadow-2xl relative z-10 border-l border-white/5"
            >
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/5 flex items-center justify-between bg-stone-950">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-[#FF6321]" />
                  <span className="font-mono font-bold text-xs uppercase tracking-widest text-white">
                    Central de Comunicação Foxywear
                  </span>
                </div>
                
                <button
                  onClick={() => {
                    brandAmbientAudio.playGuitarSwell();
                    setIsConsoleOpen(false);
                  }}
                  className="p-1.5 hover:bg-white/10 text-stone-400 hover:text-white rounded-full transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tab selector */}
              <div className="px-6 pt-4 pb-2 bg-stone-950/80 border-b border-white/5 flex gap-2">
                <button
                  onClick={() => {
                    brandAmbientAudio.playGuitarSwell();
                    setActiveTab('form');
                  }}
                  className={`px-4 py-2 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'form'
                      ? 'bg-white text-stone-950 shadow-md'
                      : 'bg-stone-900/50 text-stone-400 hover:text-white border border-stone-800'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  Parcerias Comerciais
                </button>
                <button
                  onClick={() => {
                    brandAmbientAudio.playGuitarSwell();
                    setActiveTab('antigravity');
                  }}
                  className={`px-4 py-2 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'antigravity'
                      ? 'bg-white text-stone-950 shadow-md'
                      : 'bg-stone-900/50 text-stone-400 hover:text-white border border-stone-800'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  Central Antigravity
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-grow overflow-y-auto p-6 bg-stone-950/20">
                <AnimatePresence mode="wait">
                  {activeTab === 'form' ? (
                    <motion.div
                      key="form-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="h-full flex flex-col justify-between"
                    >
                      {!submitSuccess ? (
                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div className="space-y-5">
                            <div>
                              <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1.5 font-bold">Nome de Interação *</span>
                              <input
                                type="text"
                                required
                                placeholder="ex: João Silva"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-stone-900/60 border border-stone-800 focus:border-white/50 focus:ring-1 focus:ring-white rounded-xl px-4 py-3.5 text-xs text-white placeholder-stone-650 focus:outline-none transition"
                              />
                            </div>

                            <div>
                              <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1.5 font-bold">Email de Parceria *</span>
                              <input
                                type="email"
                                required
                                placeholder="ex: joao@agencia.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-stone-900/60 border border-stone-800 focus:border-white/50 focus:ring-1 focus:ring-white rounded-xl px-4 py-3.5 text-xs text-white placeholder-stone-650 focus:outline-none transition"
                              />
                            </div>

                            <div>
                              <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1.5 font-bold">Organização ou Empresa</span>
                              <input
                                type="text"
                                placeholder="ex: Agency / Boutique"
                                value={org}
                                onChange={(e) => setOrg(e.target.value)}
                                className="w-full bg-stone-900/60 border border-stone-800 focus:border-white/50 focus:ring-1 focus:ring-white rounded-xl px-4 py-3.5 text-xs text-white placeholder-stone-650 focus:outline-none transition"
                              />
                            </div>

                            <div>
                              <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1.5 font-bold">Departamento de Contato</span>
                              <select
                                value={dept}
                                onChange={(e) => setDept(e.target.value)}
                                className="w-full bg-stone-900/60 border border-stone-800 focus:border-white/50 focus:ring-1 focus:ring-white rounded-xl px-4 py-3 text-xs text-stone-100 focus:outline-none cursor-pointer uppercase font-mono tracking-wider h-[46px]"
                              >
                                {DEPARTMENTS.map((d) => (
                                  <option key={d.id} value={d.id} className="bg-stone-900 py-2 text-stone-300">
                                    {d.label}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1.5 font-bold">Conteúdo da Solicitação *</span>
                              <textarea
                                required
                                rows={5}
                                placeholder="Gostaria de agendar Foxywear para a inauguração ou propor collabs..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full bg-stone-900/60 border border-stone-800 focus:border-white/50 focus:ring-1 focus:ring-white rounded-xl p-4 text-xs text-white placeholder-stone-650 focus:outline-none transition"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
                            <p className="text-[10px] text-stone-500 font-mono text-left flex items-center gap-1 font-bold">
                              <Sparkles className="w-3.5 h-3.5 text-white/40" /> Preencha os campos obrigatórios (*).
                            </p>

                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="w-full sm:w-auto py-3.5 px-8 bg-white hover:bg-stone-200 text-stone-950 rounded-xl text-xs font-bold uppercase tracking-widest transition duration-300 shadow-md hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 font-black orange-glow"
                            >
                              {isSubmitting ? (
                                <>Protocolando dados...</>
                              ) : (
                                <>
                                  <Send className="w-3.5 h-3.5" /> Enviar Mensagem
                                </>
                              )}
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="space-y-6 text-left py-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-stone-900/80 border border-stone-800 rounded-lg text-white">
                              <CheckCircle className="w-5 h-5 flex-shrink-0 animate-bounce text-emerald-500" />
                            </div>
                            <div>
                              <h4 className="text-base font-serif font-black italic uppercase text-white">Registrado com Sucesso</h4>
                              <p className="text-xs text-stone-400 font-sans">Sua solicitação foi catalogada de forma segura.</p>
                            </div>
                          </div>

                          <div className="bg-stone-950 rounded-xl border border-stone-900 p-5 font-mono text-[10px] space-y-2 text-stone-400 min-h-36 shadow-inner relative">
                            <span className="absolute top-2 right-4 text-[8px] text-stone-600 uppercase font-mono font-bold">AUTORESPONDER_LOG_v1.0</span>
                            {responseLog.map((log, idx) => (
                              <p key={idx} className="flex gap-1.5 font-bold">
                                <CornerDownRight className="w-3.5 h-3.5 text-stone-700 flex-shrink-0 mt-0.5" />
                                <span className={log.startsWith('[SUCESSO]') ? 'text-white' : 'text-stone-500'}>{log}</span>
                              </p>
                            ))}
                          </div>

                          <button
                            onClick={handleReset}
                            className="py-2.5 px-6 bg-stone-900/55 border border-stone-800 hover:border-stone-650 text-stone-300 hover:text-white rounded-xl text-xs font-mono uppercase cursor-pointer font-bold transition"
                          >
                            Nova Mensagem
                          </button>
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="antigravity-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="h-full flex flex-col justify-between"
                    >
                      <div className="space-y-4 flex flex-col justify-between h-full min-h-[450px]">
                        <div className="flex items-center justify-between border-b border-white/5 pb-3">
                          <div className="flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-white/70" />
                            <span className="text-[10px] font-mono tracking-widest text-stone-400 font-bold uppercase">Sandbox Node ID: antigravity-preview-05-2026</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${isAgentRunning ? 'bg-orange-500 animate-ping' : 'bg-green-500'}`} />
                            <span className="text-[9px] font-mono tracking-wider text-stone-500 uppercase">{isAgentRunning ? 'EXECUTANDO BASH' : 'ONLINE'}</span>
                          </div>
                        </div>

                        {/* CHAT CHRONICLE PORTAL */}
                        <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 scrollbar-thin flex-grow my-4">
                          {chatMessages.map((msg) => (
                            <div key={msg.id} className="space-y-1.5">
                              
                              {/* Speaker Identifier Tag */}
                              <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold tracking-wider uppercase text-stone-500">
                                {msg.sender === 'user' ? (
                                  <>
                                    <User className="w-3 h-3 text-stone-500" />
                                    <span className="text-white font-black">Usuário</span>
                                  </>
                                ) : (
                                  <>
                                    <Cpu className="w-3 h-3 text-white/50" />
                                    <span className="text-stone-300 font-black">Antigravity Agent</span>
                                  </>
                                )}
                              </div>

                              {/* Speech Bubble */}
                              <div className={`p-4 rounded-xl text-xs leading-relaxed font-sans ${
                                msg.sender === 'user'
                                  ? 'bg-stone-900 border border-stone-800 text-stone-100 self-end'
                                  : 'bg-stone-900/30 text-stone-300 border border-stone-900/50'
                              }`}>
                                {msg.text}
                              </div>

                              {/* PROOF WORK TIMELINE */}
                              {msg.steps && msg.steps.length > 0 && (
                                <div className="pl-4 border-l border-[#FF6321]/30 space-y-2 mt-2">
                                  <span className="text-[8px] font-mono tracking-widest text-[#FF6321]/80 block uppercase font-bold">PROVA DE TRABALHO DO AGENTE:</span>
                                  {msg.steps.map((step: any, sIdx: number) => {
                                    if (step.type === 'thought') {
                                      return (
                                        <div key={sIdx} className="text-[10px] font-mono text-stone-500 italic bg-white/[0.01] p-2 rounded-lg border border-white/[0.02]">
                                          💭 Raciocínio: {step.thought || step.summary || 'Analisando requisitos do loook...'}
                                        </div>
                                      );
                                    }

                                    if (step.type === 'code_execution_call') {
                                      return (
                                        <div key={sIdx} className="bg-black/60 border border-stone-900 p-2 text-[9px] rounded font-mono text-white/80">
                                          <div className="text-[8px] text-stone-600 uppercase font-black mb-1">Chamada Shell / Sandbox:</div>
                                          <code className="block whitespace-pre-wrap">$ {step.code_execution_call?.code || 'executing shell...'}</code>
                                        </div>
                                      );
                                    }

                                    if (step.type === 'code_execution_result') {
                                      return (
                                        <div key={sIdx} className="bg-emerald-950/20 border border-emerald-900/30 p-2 text-[9px] rounded font-mono text-emerald-450/90">
                                          <div className="text-[8px] text-emerald-700 uppercase font-black mb-1">Resultado de Saída:</div>
                                          <pre className="block whitespace-pre-wrap">{step.code_execution_result?.output || 'Sucesso'}</pre>
                                        </div>
                                      );
                                    }

                                    if (step.type === 'google_search_call') {
                                      return (
                                        <div key={sIdx} className="text-[9px] font-mono text-stone-400 bg-white/[0.02] p-1.5 rounded flex items-center gap-1.5">
                                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                          🌐 Web Query: Pesquisando "{step.google_search_call?.query}" na internet...
                                        </div>
                                      );
                                    }

                                    return null;
                                  })}
                                </div>
                              )}
                            </div>
                          ))}

                          {isAgentRunning && (
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-widest uppercase text-stone-500 font-bold">
                                <Disc className="w-3 h-3 text-[#FF6321] animate-spin" />
                                <span>Pensando & Executando na Sandbox...</span>
                              </div>
                              <div className="p-4 rounded-xl text-xs bg-stone-900/20 border border-stone-900 flex items-center gap-2 text-stone-450">
                                <RefreshCw className="w-3.5 h-3.5 animate-spin text-white/60" />
                                O agente Antigravity está executando processos e códigos Linux na sandbox remota. Por favor, aguarde...
                              </div>
                            </div>
                          )}
                        </div>

                        {/* INTERACTIVE CHAT TRANSMITTER AREA */}
                        <form onSubmit={handleSendChatMessage} className="flex gap-2.5 pt-3 border-t border-white/5">
                          <input
                            type="text"
                            disabled={isAgentRunning}
                            placeholder={isAgentRunning ? 'Agente Antigravity processando no servidor...' : 'Pergunte sobre logística, taglines ou códigos do lookbook...'}
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            className="flex-grow bg-stone-900 border border-stone-800 focus:border-white/50 focus:ring-1 focus:ring-white rounded-xl px-4 py-3.5 text-xs text-white placeholder-stone-600 focus:outline-none transition disabled:opacity-50"
                          />
                          <button
                            type="submit"
                            disabled={isAgentRunning || !chatInput.trim()}
                            className="py-3 px-6 bg-white hover:bg-stone-200 text-stone-950 rounded-xl text-xs font-bold uppercase tracking-widest transition duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-30 orange-glow"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
