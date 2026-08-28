'use client';

import { useState, useEffect } from 'react';
import { 
  CheckCircle2, MapPinned, Clock, Map, Car, ShieldCheck, Home 
} from 'lucide-react';
import './index.css';

export default function ConfirmacaoAgendamento({ onConcluir }) {
  const [calculandoRota, setCalculandoRota] = useState(true);

  // Simulador
  useEffect(() => {
    const timer = setTimeout(() => {
      setCalculandoRota(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="confirmacao-container fade-in-up">
      
      {/* Cabeçalho */}
      <div className="confirmacao-header">
        <div className="success-icon-wrapper pulse-soft">
          <CheckCircle2 size={40} className="success-icon" />
        </div>
        <h3 className="confirmacao-title">Agendamento Confirmado!</h3>
        <p className="confirmacao-subtitle">Sua vistoria técnica foi reservada com sucesso.</p>
      </div>

      <div className="confirmacao-content">
        
        
        <div className="resumo-grid">
          <div className="resumo-card">
            <div className="resumo-card-header">
              <Clock size={18} className="resumo-icon blue" />
              <h4>Data e Horário</h4>
            </div>
            <p className="resumo-destaque">Qui, 28 Nov às 10:00</p>
            <p className="resumo-texto">O técnico chegará dentro de uma janela de 15 minutos.</p>
          </div>

          <div className="resumo-card">
            <div className="resumo-card-header">
              <Home size={18} className="resumo-icon yellow" />
              <h4>Local da Vistoria</h4>
            </div>
            <p className="resumo-destaque">Av. Rio Madeira, 3288</p>
            <p className="resumo-texto">Flodoaldo Pontes Pinto, Porto Velho - RO</p>
          </div>
        </div>

        {/* Simulador (Mapbox / Google Maps) */}
        <div className="logistica-section">
          <h4 className="section-title"><MapPinned size={18} className="section-icon" /> Logística de Deslocamento</h4>
          
          <div className="mapa-mockup">
            <Map size={48} className="mapa-background-icon" />
            
            <div className="rota-container">
              <div className="ponto origem"></div>
              <div className="linha-tracejada">
                <Car size={16} className="carro-icon" />
              </div>
              <div className="ponto destino"></div>
            </div>

            <div className="info-rota">
              {calculandoRota ? (
                <div className="loading-rota">
                  <div className="spinner"></div>
                  <span>Calculando rota até o imóvel...</span>
                </div>
              ) : (
                <div className="resultado-rota fade-in">
                  <span className="tempo">35 min</span>
                  <span className="divisor">•</span>
                  <span className="distancia">23 km</span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Final */}
      <div className="confirmacao-actions">
        <p className="aviso-email">
          <ShieldCheck size={16} /> Um e-mail com os detalhes foi enviado para você.
        </p>
        <button type="button" className="btn-concluir pulse-hover" onClick={onConcluir}>
          Voltar para a Home
        </button>
      </div>
    </div>
  );
}