'use client';

import { useState, useEffect } from 'react';
import { CalendarDays, Clock, CheckCircle2, ArrowLeft, ArrowRight, CalendarCheck } from 'lucide-react';
import './index.css';

export default function AgendaInterativa({ onVoltar, onConfirmar }) {
  const [datasDisponiveis, setDatasDisponiveis] = useState([]);
  const [dataSelecionada, setDataSelecionada] = useState(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState(null);

  // Horários de exemplo
  const horarios = ['08:00', '09:30', '11:00', '14:00', '15:30', '17:00'];

  useEffect(() => {
    const dias = [];
    let dataAtual = new Date();
    
    while (dias.length < 5) {
      dataAtual.setDate(dataAtual.getDate() + 1);
      // Pula Sábado (6) e Domingo (0)
      if (dataAtual.getDay() !== 0 && dataAtual.getDay() !== 6) {
        dias.push(new Date(dataAtual));
      }
    }
    setDatasDisponiveis(dias);
  }, []);

  const formatarData = (data) => {
    return new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' }).format(data);
  };

  const handleConfirmar = (e) => {
    e.preventDefault();
    if (dataSelecionada && horarioSelecionado) {
      console.log("Agendamento:", { data: dataSelecionada, horario: horarioSelecionado });
      if(onConfirmar) onConfirmar();
    }
  };

  return (
    <div className="agenda-container fade-in-right">
      <div className="agenda-header">
        <CalendarCheck size={28} className="agenda-icon-main" />
        <h3 className="agenda-title">Escolha a Data e Horário</h3>
        <p className="agenda-subtitle">Selecione o melhor momento para a vistoria técnica no local.</p>
      </div>

      <div className="agenda-content">
        
        {/* SESSÃO DE DATAS */}
        <div className="agenda-section">
          <h4 className="section-title"><CalendarDays size={18} className="section-icon" /> Dias Disponíveis</h4>
          <div className="grid-opcoes">
            {datasDisponiveis.map((data, index) => {
              const dataFormatada = formatarData(data);
              const isSelected = dataSelecionada === dataFormatada;
              return (
                <button 
                  key={index} 
                  type="button"
                  className={`card-opcao ${isSelected ? 'selected' : ''}`}
                  onClick={() => {
                    setDataSelecionada(dataFormatada);
                    setHorarioSelecionado(null); 
                  }}
                >
                  {isSelected && <CheckCircle2 size={16} className="check-icon" />}
                  <span>{dataFormatada.replace('.', '')}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SESSÃO DE HORÁRIOS */}
        <div className={`agenda-section ${!dataSelecionada ? 'disabled-section' : ''}`}>
          <h4 className="section-title"><Clock size={18} className="section-icon" /> Horários</h4>
          <div className="grid-opcoes">
            {horarios.map((hora, index) => {
              const isSelected = horarioSelecionado === hora;
              return (
                <button 
                  key={index} 
                  type="button"
                  disabled={!dataSelecionada}
                  className={`card-opcao ${isSelected ? 'selected' : ''}`}
                  onClick={() => setHorarioSelecionado(hora)}
                >
                  {isSelected && <CheckCircle2 size={16} className="check-icon" />}
                  <span>{hora}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* RODAPÉ */}
      <div className="agenda-actions">
        <button type="button" className="btn-voltar" onClick={onVoltar}>
          <ArrowLeft size={18} />
          Voltar
        </button>
        
        <button 
          type="button" 
          className={`btn-avancar ${dataSelecionada && horarioSelecionado ? 'ready' : ''}`}
          disabled={!dataSelecionada || !horarioSelecionado}
          onClick={handleConfirmar}
        >
          Confirmar Agendamento
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}