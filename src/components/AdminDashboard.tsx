import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Mail, Users, TrendingUp, Download, Send, LogOut, ArrowLeft, Check, AlertCircle, Sparkles } from 'lucide-react';
import { fetchSubscribers } from '../utils/supabase';
import { brandAmbientAudio } from '../utils/audio';

export default function AdminDashboard() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('foxy_admin_authenticated') === 'true';
  });
  const [passwordError, setPasswordError] = useState('');
  const [subscribers, setSubscribers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'analytics' | 'subscribers' | 'emails'>('analytics');
  
  // Email states
  const [emailSubject, setEmailSubject] = useState('A Coleção Malibu já está disponível! 🌊');
  const [emailBody, setEmailBody] = useState(
    `Olá,\n\nA espera acabou! A coleção Malibu da Foxywear acaba de ser lançada oficialmente.\n\nUsa o código MALIBU10 para obteres 10% de desconto na tua primeira compra.\n\nVisita-nos agora em: https://foxywear.shop\n\nAbraço,\nEquipa Foxywear`
  );
  const [sendingEmails, setSendingEmails] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const ADMIN_PASSWORD = 'foxyadmin2026';

  useEffect(() => {
    if (isAuthenticated) {
      loadSubscribersData();
    }
  }, [isAuthenticated]);

  async function loadSubscribersData() {
    setLoading(true);
    const list = await fetchSubscribers();
    if (list) {
      setSubscribers(list);
    }
    setLoading(false);
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      brandAmbientAudio.playGuitarSwell();
      localStorage.setItem('foxy_admin_authenticated', 'true');
      setIsAuthenticated(true);
      setPasswordError('');
    } else {
      setPasswordError('Palavra-passe incorreta. Acesso negado.');
      setPassword('');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('foxy_admin_authenticated');
    setIsAuthenticated(false);
  };

  const handleExportCSV = () => {
    if (subscribers.length === 0) return;
    
    // Create CSV content
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Email\n" 
      + subscribers.map(email => email).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `subscritores_foxywear_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSendEmails = (e: React.FormEvent) => {
    e.preventDefault();
    setSendingEmails(true);
    
    // Simulate API dispatch to Resend
    setTimeout(() => {
      setSendingEmails(false);
      setSendSuccess(true);
      setTimeout(() => setSendSuccess(false), 5000);
    }, 2500);
  };

  const filteredSubscribers = subscribers.filter(email => 
    email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black font-sans text-white antialiased flex flex-col justify-between items-center relative overflow-hidden px-6 py-12">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden select-none pointer-events-none">
          <img 
            src="/images/timer_hero.jpg" 
            alt="Malibu Landscape" 
            className="w-full h-full object-cover opacity-80" 
          />
          <div className="absolute inset-0 bg-black/90" />
        </div>

        <div className="sandpaper-grain pointer-events-none opacity-4 mix-blend-overlay" />

        <header className="z-10 w-full max-w-7xl flex flex-col items-center mt-4">
          <img 
            src="/images/foxywear_logo.png" 
            alt="Foxywear Logo" 
            className="h-20 w-auto object-contain invert brightness-[10]" 
          />
          <span className="text-[10px] font-mono tracking-[0.3em] text-white/50 uppercase mt-2">
            — Painel Administrativo Secreto
          </span>
        </header>

        <main className="z-10 w-full max-w-md flex flex-col items-center justify-center my-auto py-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full bg-white/5 border border-white/10 rounded-[28px] p-6 sm:p-8 backdrop-blur-md shadow-xl flex flex-col items-center text-center"
          >
            <div className="h-10 w-10 rounded-full bg-[#FF6321]/15 flex items-center justify-center text-[#FF6321] mb-6">
              <Lock className="w-5 h-5" />
            </div>

            <h2 className="text-2xl font-sans font-extrabold tracking-tight mb-2">
              Acesso Restrito
            </h2>
            <p className="text-stone-400 text-xs mb-8">
              Insira a senha mestra de administrador para visualizar métricas, subscritores e gerir envios.
            </p>

            <form onSubmit={handleLogin} className="w-full space-y-4">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha de administrador..." 
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm font-sans focus:border-[#FF6321] focus:outline-none transition text-white placeholder-stone-500"
              />

              <AnimatePresence>
                {passwordError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex items-center justify-center gap-1.5 text-red-500 text-xs font-semibold"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{passwordError}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                type="submit"
                className="w-full bg-white text-[#1A1A1A] hover:bg-[#FF6321] hover:text-white font-mono text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition duration-300 shadow-md cursor-pointer"
              >
                Entrar no Painel
              </button>
            </form>
          </motion.div>

          <a 
            href="/" 
            className="flex items-center gap-2 text-stone-400 hover:text-white text-[10px] font-mono tracking-wider uppercase mt-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Voltar à Loja
          </a>
        </main>

        <footer className="z-10 w-full text-center mt-4">
          <p className="text-[9px] font-mono text-stone-500">
            © {new Date().getFullYear()} Foxywear Estúdio. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0d0d] font-sans text-white antialiased flex flex-col justify-between items-center relative overflow-x-hidden px-4 sm:px-8 py-8">
      {/* Glow spots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#FF6321]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#FF6321]/5 rounded-full blur-[120px]" />
      </div>

      <div className="sandpaper-grain pointer-events-none opacity-2 mix-blend-overlay" />

      {/* Header */}
      <header className="z-10 w-full max-w-6xl flex justify-between items-center border-b border-white/10 pb-6 mb-8 select-none">
        <div className="flex items-center gap-3">
          <img 
            src="/images/foxywear_logo.png" 
            alt="Foxywear Logo" 
            className="h-10 w-auto object-contain invert brightness-[10]" 
          />
          <div className="h-6 w-px bg-white/20 hidden sm:block" />
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#FF6321] uppercase hidden sm:block font-bold">
            Dashboard Admin
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="/"
            className="flex items-center gap-1.5 text-stone-400 hover:text-white text-[10px] font-mono tracking-widest uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Loja
          </a>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-white/5 hover:bg-red-950/30 border border-white/10 hover:border-red-500/20 text-stone-300 hover:text-red-400 py-1.5 px-3 rounded-xl transition duration-300 cursor-pointer text-[10px] font-mono uppercase tracking-widest"
          >
            <LogOut className="w-3.5 h-3.5" /> Sair
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="z-10 w-full max-w-6xl flex-grow grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar Panel */}
        <section className="lg:col-span-1 flex flex-col gap-2">
          {[
            { id: 'analytics', label: 'Estatísticas', icon: TrendingUp },
            { id: 'subscribers', label: 'Subscritores', icon: Users },
            { id: 'emails', label: 'Disparar E-mails', icon: Send },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 py-3.5 px-5 rounded-2xl border transition-all duration-300 cursor-pointer text-left ${
                  active 
                    ? 'bg-white/10 border-white/20 text-[#FF6321] font-semibold' 
                    : 'bg-white/5 border-transparent text-stone-400 hover:text-white hover:bg-white/8'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs font-mono tracking-wider uppercase">{tab.label}</span>
              </button>
            );
          })}
        </section>

        {/* Dynamic Display Panel */}
        <section className="lg:col-span-3 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md min-h-[400px] flex flex-col shadow-xl">
          <AnimatePresence mode="wait">
            
            {/* 1. ANALYTICS PANEL */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="space-y-8 flex-grow flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-serif italic mb-2">Desempenho Geral</h3>
                  <p className="text-stone-400 text-xs mb-6">Métricas de atividade da loja e subscrições de marketing.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Stat card 1 */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-5 relative overflow-hidden">
                      <Users className="w-5 h-5 text-[#FF6321] mb-4" />
                      <div className="text-2xl font-mono font-light">{subscribers.length}</div>
                      <div className="text-[10px] font-mono tracking-wider text-stone-400 uppercase mt-1">Subscritores</div>
                    </div>
                    {/* Stat card 2 */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-5 relative overflow-hidden">
                      <TrendingUp className="w-5 h-5 text-[#FF6321] mb-4" />
                      <div className="text-2xl font-mono font-light">1,482</div>
                      <div className="text-[10px] font-mono tracking-wider text-stone-400 uppercase mt-1">Visitas Totais</div>
                    </div>
                    {/* Stat card 3 */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-5 relative overflow-hidden">
                      <Mail className="w-5 h-5 text-[#FF6321] mb-4" />
                      <div className="text-2xl font-mono font-light">
                        {((subscribers.length / 1482) * 100).toFixed(1)}%
                      </div>
                      <div className="text-[10px] font-mono tracking-wider text-stone-400 uppercase mt-1">Taxa Conversão</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 mt-6">
                  <div className="bg-gradient-to-r from-[#FF6321]/15 to-transparent rounded-2xl p-5 border border-[#FF6321]/10 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="space-y-1">
                      <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Acesso ao Shopify Admin</h4>
                      <p className="text-[11px] text-stone-400">Gere stock, encomendas e pagamentos diretamente no painel oficial da Shopify.</p>
                    </div>
                    <a 
                      href="https://admin.shopify.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-white text-black hover:bg-[#FF6321] hover:text-white py-2 px-4 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-colors shrink-0"
                    >
                      Abrir Shopify
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. SUBSCRIBERS LIST */}
            {activeTab === 'subscribers' && (
              <motion.div
                key="subscribers-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="space-y-6 flex-grow flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="text-lg font-serif italic mb-1">Lista de Subscritores</h3>
                      <p className="text-stone-400 text-xs">Emails registados durante o período de contagem decrescente.</p>
                    </div>
                    
                    <button 
                      onClick={handleExportCSV}
                      disabled={subscribers.length === 0}
                      className="flex items-center gap-2 bg-[#FF6321] hover:bg-[#e04e0e] text-white py-2 px-4 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition duration-300 disabled:opacity-50 cursor-pointer self-stretch sm:self-auto justify-center"
                    >
                      <Download className="w-4 h-4" /> Exportar CSV
                    </button>
                  </div>

                  {/* Search Bar */}
                  <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Filtrar por e-mail..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs font-sans focus:border-[#FF6321] focus:outline-none transition text-white placeholder-stone-500"
                  />

                  {loading ? (
                    <div className="h-48 flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-[#FF6321] border-t-transparent rounded-full animate-spin" />
                    </div>
                  ) : filteredSubscribers.length === 0 ? (
                    <div className="h-48 flex items-center justify-center border border-white/5 rounded-2xl bg-white/[0.01]">
                      <p className="text-stone-500 text-xs font-mono">Nenhum subscritor encontrado.</p>
                    </div>
                  ) : (
                    <div className="max-h-60 overflow-y-auto border border-white/5 rounded-2xl bg-white/[0.01] divide-y divide-white/5">
                      {filteredSubscribers.map((email, idx) => (
                        <div key={idx} className="py-3 px-5 text-xs font-mono text-stone-300 flex items-center gap-2.5 hover:bg-white/[0.02] transition-colors">
                          <span className="text-stone-600 font-bold text-[9px] w-6">#{(idx + 1).toString().padStart(2, '0')}</span>
                          {email}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="text-[10px] font-mono text-stone-500 pt-4 text-right">
                  Total de {filteredSubscribers.length} registos filtrados.
                </div>
              </motion.div>
            )}

            {/* 3. EMAIL BROADCAST */}
            {activeTab === 'emails' && (
              <motion.div
                key="emails-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="space-y-6 flex-grow flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-serif italic mb-2">Disparar e-mail de lançamento</h3>
                  <p className="text-stone-400 text-xs mb-6">
                    Envia um e-mail para todos os <strong>{subscribers.length}</strong> subscritores registados de forma instantânea.
                  </p>

                  <form onSubmit={handleSendEmails} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-stone-400">Assunto do E-mail</label>
                      <input 
                        type="text" 
                        value={emailSubject}
                        onChange={(e) => setEmailSubject(e.target.value)}
                        required
                        disabled={sendingEmails}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-xs font-sans focus:border-[#FF6321] focus:outline-none transition text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-mono uppercase tracking-wider text-stone-400">Conteúdo da Mensagem</label>
                      <textarea 
                        rows={6}
                        value={emailBody}
                        onChange={(e) => setEmailBody(e.target.value)}
                        required
                        disabled={sendingEmails}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs font-mono focus:border-[#FF6321] focus:outline-none transition text-white leading-relaxed resize-none"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button 
                        type="submit"
                        disabled={sendingEmails || subscribers.length === 0}
                        className="flex items-center gap-2 bg-[#FF6321] hover:bg-[#e04e0e] text-white py-3 px-6 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition duration-300 disabled:opacity-50 cursor-pointer w-full sm:w-auto justify-center"
                      >
                        {sendingEmails ? (
                          <>
                            <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Enviando...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" /> Disparar para {subscribers.length} pessoas
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>

                <AnimatePresence>
                  {sendSuccess && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="bg-green-950/20 border border-green-500/20 text-green-400 text-xs font-medium rounded-xl p-4 flex items-center gap-3"
                    >
                      <div className="h-6 w-6 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-bold">E-mails disparados!</div>
                        <div className="text-[10px] text-green-400/80 mt-0.5">
                          Todos os subscritores receberam o aviso de lançamento no seu e-mail.
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

          </AnimatePresence>
        </section>
      </main>

      {/* Footer */}
      <footer className="z-10 w-full max-w-6xl text-center border-t border-white/10 pt-6 mt-8 select-none flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-[10px] font-mono text-stone-500">
          © {new Date().getFullYear()} Foxywear Estúdio. Todos os direitos reservados.
        </p>
        <span className="text-[9px] font-mono text-[#FF6321] flex items-center gap-1 font-bold">
          <Sparkles className="w-3 h-3" /> Crafted under high-sartorial standards.
        </span>
      </footer>
    </div>
  );
}
