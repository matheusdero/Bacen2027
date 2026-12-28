import React from 'react';
import { ShieldCheck, Layers } from 'lucide-react';
import { BancaId } from '../types';

interface BancaSwitcherBarProps {
  activeBanca: BancaId;
  onChangeBanca: (banca: BancaId) => void;
  cebraspeLabel: string;
  cebraspeMeta: string;
  fgvLabel: string;
  fgvMeta: string;
}

export const BancaSwitcherBar: React.FC<BancaSwitcherBarProps> = ({
  activeBanca,
  onChangeBanca,
  cebraspeLabel,
  cebraspeMeta,
  fgvLabel,
  fgvMeta,
}) => (
  <div className="banca-switcher-bar" role="tablist" aria-label="Selecionar padrão de banca">
    <button
      type="button"
      role="tab"
      aria-selected={activeBanca === 'cebraspe'}
      className={`banca-switch-btn ${activeBanca === 'cebraspe' ? 'active' : ''}`}
      onClick={() => onChangeBanca('cebraspe')}
    >
      <Layers size={15} />
      <div>
        <strong>{cebraspeLabel}</strong>
        <span>{cebraspeMeta}</span>
      </div>
    </button>

    <button
      type="button"
      role="tab"
      aria-selected={activeBanca === 'fgv'}
      className={`banca-switch-btn is-fgv ${activeBanca === 'fgv' ? 'active' : ''}`}
      onClick={() => onChangeBanca('fgv')}
    >
      <ShieldCheck size={15} />
      <div>
        <strong>{fgvLabel}</strong>
        <span>{fgvMeta}</span>
      </div>
    </button>
  </div>
);
