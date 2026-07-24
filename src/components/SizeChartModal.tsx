import React, { useState } from 'react';
import { X, Ruler, Check } from 'lucide-react';

interface SizeChartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeChartModal: React.FC<SizeChartModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  const chartData = [
    { size: 'S', chestIn: '35" - 38"', chestCm: '88 - 96 cm', waistIn: '29" - 32"', waistCm: '73 - 81 cm', hipsIn: '35" - 37"', hipsCm: '88 - 94 cm' },
    { size: 'M', chestIn: '38" - 41"', chestCm: '96 - 104 cm', waistIn: '32" - 35"', waistCm: '81 - 89 cm', hipsIn: '38" - 40"', hipsCm: '95 - 101 cm' },
    { size: 'L', chestIn: '41" - 44"', chestCm: '104 - 112 cm', waistIn: '35" - 38"', waistCm: '89 - 97 cm', hipsIn: '41" - 43"', hipsCm: '102 - 109 cm' },
    { size: 'XL', chestIn: '44" - 48.5"', chestCm: '112 - 124 cm', waistIn: '38" - 43"', waistCm: '97 - 109 cm', hipsIn: '44" - 47"', hipsCm: '110 - 120 cm' },
    { size: 'XXL', chestIn: '48.5" - 53.5"', chestCm: '124 - 136 cm', waistIn: '43" - 47.5"', waistCm: '109 - 121 cm', hipsIn: '47" - 50.5"', hipsCm: '120 - 128 cm' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn" id="size-chart-backdrop">
      <div className="relative bg-[#181818] border border-[#27272A] rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#27272A] hover:bg-[#E50914] text-white transition-colors"
          id="close-size-chart-btn"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#E50914] flex items-center justify-center text-white red-glow-sm">
            <Ruler className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase text-white">Streetwear Sizing Guide</h3>
            <p className="text-xs text-[#A1A1AA]">Standard sizing for Nike, Adidas, Puma & Under Armour</p>
          </div>
        </div>

        {/* Unit Toggle */}
        <div className="flex items-center justify-between mb-4 bg-[#0A0A0A] p-2 rounded-xl border border-[#27272A]">
          <span className="text-xs font-bold uppercase text-[#A1A1AA] px-2">Measurement Unit:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setUnit('inches')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase transition-all ${
                unit === 'inches' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Inches (in)
            </button>
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase transition-all ${
                unit === 'cm' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Centimeters (cm)
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-[#27272A] rounded-2xl bg-[#0A0A0A]">
          <table className="w-full text-left text-xs text-[#A1A1AA]">
            <thead className="bg-[#181818] text-white font-black uppercase border-b border-[#27272A]">
              <tr>
                <th className="p-3">Size</th>
                <th className="p-3">Chest</th>
                <th className="p-3">Waist</th>
                <th className="p-3">Hips</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272A]">
              {chartData.map((row) => (
                <tr key={row.size} className="hover:bg-[#181818]">
                  <td className="p-3 font-mono font-black text-[#E50914] text-sm">{row.size}</td>
                  <td className="p-3 text-white font-medium">{unit === 'inches' ? row.chestIn : row.chestCm}</td>
                  <td className="p-3 text-white font-medium">{unit === 'inches' ? row.waistIn : row.waistCm}</td>
                  <td className="p-3 text-white font-medium">{unit === 'inches' ? row.hipsIn : row.hipsCm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-zinc-500 font-semibold mt-4">
          💡 <strong>Pro Tip:</strong> Most streetwear hoodies and t-shirts in this drop feature an oversized boxy fit. If you prefer a tailored athletic fit, consider ordering one size down.
        </p>

      </div>
    </div>
  );
};
