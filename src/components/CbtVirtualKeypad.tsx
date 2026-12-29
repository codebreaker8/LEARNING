import React from 'react';
import { Delete } from 'lucide-react';

interface CbtVirtualKeypadProps {
  value: string;
  onChange: (val: string) => void;
}

/**
 * Authentic NTA JEE Main Section B on-screen virtual numeric keypad.
 * Allows entering digits, single decimal point, and leading minus sign.
 */
export const CbtVirtualKeypad: React.FC<CbtVirtualKeypadProps> = ({ value, onChange }) => {
  const append = (ch: string) => {
    if (ch === '-') {
      if (value.startsWith('-')) onChange(value.slice(1));
      else onChange(`-${value}`);
      return;
    }
    if (ch === '.') {
      if (value.includes('.')) return;
      onChange(value ? `${value}.` : '0.');
      return;
    }
    if (value.length >= 12) return;
    onChange(`${value}${ch}`);
  };

  const backspace = () => {
    onChange(value.slice(0, -1));
  };

  const clearAll = () => {
    onChange('');
  };

  const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '-'];

  return (
    <div className="max-w-[290px] border border-[#CBD5E1] bg-[#F1F5F9] p-3.5 rounded-sm space-y-2.5 select-none">
      <div className="bg-white border border-[#94A3B8] px-3 py-2 flex items-center justify-between gap-2 min-h-[42px]">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            const next = e.target.value;
            if (/^-?\d*\.?\d*$/.test(next) && next.length <= 12) {
              onChange(next);
            }
          }}
          placeholder="Use keypad or type"
          aria-label="Numerical response value"
          className="w-full bg-transparent text-[16px] font-bold font-mono-num text-[#0F172A] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => append(k)}
            className="h-10 bg-white border border-[#CBD5E1] hover:bg-[#E2E8F0] active:bg-[#CBD5E1] text-[15px] font-bold font-mono-num text-[#0F172A] rounded-sm transition-colors cursor-pointer"
          >
            {k}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
        <button
          type="button"
          onClick={backspace}
          className="h-9 bg-white border border-[#CBD5E1] hover:bg-[#E2E8F0] text-[12px] font-semibold text-[#334155] rounded-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Delete className="w-3.5 h-3.5" /> Backspace
        </button>
        <button
          type="button"
          onClick={clearAll}
          className="h-9 bg-white border border-[#CBD5E1] hover:bg-[#FEE2E2] hover:border-[#FCA5A5] text-[12px] font-semibold text-[#991B1B] rounded-sm cursor-pointer"
        >
          Clear All
        </button>
      </div>
    </div>
  );
};
