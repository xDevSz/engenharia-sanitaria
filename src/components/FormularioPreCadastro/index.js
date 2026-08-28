'use client';

import { useState } from 'react';
import { 
  User, Phone, Mail, MapPin, Building2, 
  Map, Home, Briefcase, Users, CheckCircle2, AlertCircle 
} from 'lucide-react';
import './index.css'; 

export default function FormularioPreCadastro({ onAvancar }) {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
    usoImovel: '',
    tipoImovel: ''
  });

  const [cepStatus, setCepStatus] = useState('idle'); // idle, loading, success, error

  const buscarCep = async (cep) => {
    const cepLimpo = cep.replace(/\D/g, '');
    if (cepLimpo.length === 8) {
      setCepStatus('loading');
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const data = await res.json();
        if (!data.erro) {
          setFormData((prev) => ({
            ...prev,
            logradouro: data.logradouro,
            bairro: data.bairro,
            cidade: data.localidade,
            estado: data.uf
          }));
          setCepStatus('success');
        } else {
          setCepStatus('error');
        }
      } catch (error) {
        console.error("Erro ao buscar CEP:", error);
        setCepStatus('error');
      }
    } else {
      setCepStatus('idle');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === 'cep') {
      buscarCep(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dados do Pré-Cadastro:", formData);
    
    // Troca tela
    if (onAvancar) {
      onAvancar();
    }
  };

  return (
    <div className="pre-cadastro-container">
      <div className="pre-cadastro-card fade-in-up">
        
        <div className="header-section">
          <div className="icon-wrapper">
            <Building2 size={32} className="header-icon" />
          </div>
          <h2 className="pre-cadastro-title">Portal de Pré-Cadastramento</h2>
          <p className="pre-cadastro-subtitle">Etapa 1: Triagem e Informações do Local</p>
        </div>

        <form onSubmit={handleSubmit} className="pre-cadastro-form">
          
          {/* BLOCO 1: DADOS GERAIS */}
          <fieldset className="form-section slide-in-right-1">
            <legend><User className="legend-icon" size={18} /> Dados Gerais</legend>
            <div className="input-group">
              <label>Nome do Contratante <span className="required">*</span></label>
              <div className="input-wrapper">
                <User className="input-icon" size={18} />
                <input type="text" name="nome" value={formData.nome} onChange={handleChange} required placeholder="Ex: Victor Eduardo" />
              </div>
            </div>
            
            <div className="row-group">
              <div className="input-group">
                <label>WhatsApp / Telefone <span className="required">*</span></label>
                <div className="input-wrapper">
                  <Phone className="input-icon" size={18} />
                  <input type="text" name="telefone" value={formData.telefone} onChange={handleChange} required placeholder="(00) 00000-0000" />
                </div>
              </div>
              <div className="input-group">
                <label>E-mail <span className="required">*</span></label>
                <div className="input-wrapper">
                  <Mail className="input-icon" size={18} />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="contato@empresa.com" />
                </div>
              </div>
            </div>
          </fieldset>

          {/* BLOCO 2: LOCALIZADOR & ENDEREÇO */}
          <fieldset className="form-section slide-in-right-2">
            <legend><MapPin className="legend-icon" size={18} /> Localizador & Endereço Completo</legend>
            
            <div className="row-group cep-row">
              <div className="input-group cep-group">
                <label>CEP <span className="required">*</span></label>
                <div className="input-wrapper">
                  <Map className="input-icon" size={18} />
                  <input type="text" name="cep" value={formData.cep} onChange={handleChange} required placeholder="00000-000" maxLength="9" />
                  {cepStatus === 'success' && <CheckCircle2 className="status-icon success" size={18} />}
                  {cepStatus === 'error' && <AlertCircle className="status-icon error" size={18} />}
                </div>
              </div>
              <div className="input-group logradouro-flex">
                <label>Logradouro <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input type="text" name="logradouro" value={formData.logradouro} onChange={handleChange} required placeholder="Rua, Avenida, etc." />
                </div>
              </div>
            </div>

            <div className="row-group">
              <div className="input-group num-group">
                <label>Número <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input type="text" name="numero" value={formData.numero} onChange={handleChange} required />
                </div>
              </div>
              <div className="input-group">
                <label>Complemento</label>
                <div className="input-wrapper">
                  <input type="text" name="complemento" value={formData.complemento} onChange={handleChange} placeholder="Apto, Bloco..." />
                </div>
              </div>
              <div className="input-group">
                <label>Bairro <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input type="text" name="bairro" value={formData.bairro} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="row-group">
              <div className="input-group">
                <label>Cidade <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input type="text" name="cidade" value={formData.cidade} onChange={handleChange} required />
                </div>
              </div>
              <div className="input-group uf-group">
                <label>UF <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input type="text" name="estado" value={formData.estado} onChange={handleChange} required maxLength="2" placeholder="RO" />
                </div>
              </div>
            </div>
          </fieldset>

          {/* BLOCO 3: CLASSIFICAÇÃO DO IMÓVEL */}
          <fieldset className="form-section slide-in-right-3">
            <legend><Home className="legend-icon" size={18} /> Classificação do Imóvel</legend>
            <div className="row-group">
              <div className="input-group">
                <label>Uso do Imóvel <span className="required">*</span></label>
                <div className="input-wrapper select-wrapper">
                  <Briefcase className="input-icon" size={18} />
                  <select name="usoImovel" value={formData.usoImovel} onChange={handleChange} required>
                    <option value="" disabled>Selecione o uso...</option>
                    <option value="Empresarial">Empresarial</option>
                    <option value="Residencial">Residencial</option>
                    <option value="Institucional">Institucional</option>
                  </select>
                </div>
              </div>
              <div className="input-group">
                <label>Tipo do Imóvel <span className="required">*</span></label>
                <div className="input-wrapper select-wrapper">
                  <Users className="input-icon" size={18} />
                  <select name="tipoImovel" value={formData.tipoImovel} onChange={handleChange} required>
                    <option value="" disabled>Selecione o tipo...</option>
                    <option value="Individual">Individual</option>
                    <option value="Coletivo">Coletivo (Condomínios, etc.)</option>
                  </select>
                </div>
              </div>
            </div>
          </fieldset>

          <button type="submit" className="btn-submit pulse-hover">
            Avançar para Agendamento
          </button>
        </form>
      </div>
    </div>
  );
}