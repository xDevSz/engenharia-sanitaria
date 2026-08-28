'use client'; 

import { useState, useEffect } from 'react';
import FormularioPreCadastro from '@/components/FormularioPreCadastro';
import AgendaInterativa from '@/components/AgendaInterativa'; 
import ConfirmacaoAgendamento from '@/components/ConfirmacaoAgendamento';
import { 
  ShieldCheck, Bug, Leaf, MessageCircle, ChevronDown, 
  CheckCircle2, MapPin, FileText, Scan, FileSignature, Hexagon 
} from 'lucide-react';
import './page.css';

export default function HomePage() {
  const [etapa, setEtapa] = useState(1);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const carouselItems = [
    { id: 0, title: "Gestão Sanitária", desc: "Integração BIM total", icon: Scan, color: "blue" },
    { id: 1, title: "Mapeamento Físico", desc: "Análise estrutural", icon: Bug, color: "yellow" },
    { id: 2, title: "Biofilia", desc: "Sustentabilidade", icon: Leaf, color: "green" },
    { id: 3, title: "Laudos Oficiais", desc: "Emissão certificada", icon: FileSignature, color: "blue" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
    }, 3500); 
    return () => clearInterval(timer);
  }, [carouselItems.length]);

  const getSlideStyle = (index) => {
    let diff = index - currentSlide;
    if (diff === -3) diff = 1;
    if (diff === 3) diff = -1;
    if (diff === 2 || diff === -2) diff = 2; 

    const absDiff = Math.abs(diff);
    const isVisible = absDiff <= 1; 

    return {
      transform: `translateX(${diff * 120}px) scale(${1 - absDiff * 0.15}) perspective(1000px) rotateY(${diff * -25}deg)`,
      zIndex: 10 - absDiff,
      opacity: isVisible ? (absDiff === 0 ? 1 : 0.6) : 0,
      pointerEvents: diff === 0 ? 'auto' : 'none'
    };
  };

  return (
    <div className="home-wrapper">
      
      {/* BACKGROUND  */}
      <div className="background-effects">
        <div className="grid-overlay"></div>
        {/* Luzes difusas */}
        <div className="glow-blob blue"></div>
        <div className="glow-blob green"></div>
        <div className="glow-blob yellow"></div>
        
        {/* Formas geométricas  */}
        <Hexagon className="floating-shape shape-1" size={120} strokeWidth={0.5} />
        <Hexagon className="floating-shape shape-2" size={80} strokeWidth={1} />
        <Hexagon className="floating-shape shape-3" size={150} strokeWidth={0.5} />
        <Hexagon className="floating-shape shape-4" size={60} strokeWidth={1} />
      </div>

      {/* CABEÇALHO / NAVBAR */}
      <header className={`home-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="logo-container">
          <ShieldCheck className="logo-icon" size={32} />
          <h1 className="logo-text">
            Engenharia<span>Sanitária</span>
          </h1>
        </div>
        
        <a href="https://wa.me/5500000000000" target="_blank" rel="noopener noreferrer" className="btn-whatsapp-header pulse-hover">
          <MessageCircle size={20} />
          <span className="btn-text">Atendimento</span>
        </a>
      </header>

      {/* SECTION */}
      <section className="hero-section">
        <div className="hero-grid">
          
          <div className="hero-text-content fade-in-up">
            <div className="badge-wrapper">
              <span className="hero-badge">Tecnologia & Segurança Biológica</span>
            </div>
            
            <h2 className="hero-title">
              Controle de Pragas e <br/>
              <span className="highlight-gradient">Gestão Sanitária Especializada</span>
            </h2>
            <p className="hero-description">
              Metodologia transparente por etapas com integração BIM. Agende sua vistoria técnica preenchendo os dados abaixo para darmos início ao seu diagnóstico.
            </p>
          </div>

          <div className="hero-carousel-content fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="carousel-container">
              {carouselItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={item.id} 
                    className={`carousel-slide border-${item.color}`}
                    style={getSlideStyle(index)}
                  >
                    <div className="slide-content">
                      <div className={`slide-icon-wrapper bg-${item.color}`}>
                        <IconComponent size={48} className={`icon-${item.color}`} />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        <div className="scroll-indicator bounce">
          <p>Iniciar Jornada</p>
          <ChevronDown size={24} className="chevron-icon"/>
        </div>
      </section>

      {/* ÁREA DE INTEGRAÇÃO DO ONBOARDING */}
      <section id="pre-cadastro" className="form-integration-section">
        <div className="onboarding-panel fade-in-up">
          
          <div className="step-progress-container">
            <div className={`step ${etapa >= 1 ? 'active' : 'pending'}`}>
              <div className="step-icon-wrapper"><CheckCircle2 size={20} /></div>
              <span>1. Triagem & Cadastro</span>
            </div>
            <div className="step-divider"></div>
            
            <div className={`step ${etapa >= 2 ? 'active' : 'pending'}`}>
              <div className="step-icon-wrapper"><MapPin size={20} /></div>
              <span>2. Agendamento</span>
            </div>
            <div className="step-divider"></div>
            
            <div className={`step ${etapa >= 3 ? 'active' : 'pending'}`}>
              <div className="step-icon-wrapper"><FileText size={20} /></div>
              <span>3. Vistoria & BIM</span>
            </div>
          </div>

          <div className="form-wrapper">
            {etapa === 1 && (
              <FormularioPreCadastro onAvancar={() => setEtapa(2)} />
            )}
            {etapa === 2 && (
              <AgendaInterativa 
                onVoltar={() => setEtapa(1)} 
                onConfirmar={() => setEtapa(3)} 
              />
            )}
            {etapa === 3 && (
              <ConfirmacaoAgendamento 
                onConcluir={() => {
                  setEtapa(1); 
                  alert("Jornada de captação concluída!");
                }}
              />
            )}
          </div>

        </div>
      </section>

      <footer className="home-footer">
        <p>© {new Date().getFullYear()} Engenharia Sanitária & Controle de Pragas. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}