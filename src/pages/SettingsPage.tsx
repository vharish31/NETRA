import React, { useState } from 'react';
import { Settings, Lock, Sliders } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [autoCorrelate, setAutoCorrelate] = useState(true);
  const [highSensMode, setHighSensMode] = useState(true);

  return (
    <div className="space-y-4 max-w-5xl mx-auto font-mono text-xs select-none">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <Settings className="w-4 h-4" /> WORKSTATION CONFIGURATION & SYSTEM PARAMETERS
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Configure correlation algorithm thresholds, legal intercept gateways, encryption keys, and evidence retention policies.
          </p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Intelligence Engine Settings */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-lg space-y-4">
          <div className="text-xs font-bold text-slate-200 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" /> CORRELATION ALGORITHM CONFIG
          </div>

          <div className="space-y-3 font-sans text-xs">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-100">Auto Cross-Domain Correlation</div>
                <div className="text-[11px] text-slate-400">Trigger link analysis on new evidence ingestion</div>
              </div>
              <input
                type="checkbox"
                checked={autoCorrelate}
                onChange={() => setAutoCorrelate(!autoCorrelate)}
                className="accent-cyan-500 w-4 h-4"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-100">High Sensitivity Anomaly Detection</div>
                <div className="text-[11px] text-slate-400">Flag statistical variances exceeding +3.5 Z-score</div>
              </div>
              <input
                type="checkbox"
                checked={highSensMode}
                onChange={() => setHighSensMode(!highSensMode)}
                className="accent-cyan-500 w-4 h-4"
              />
            </div>
          </div>
        </div>

        {/* Security & Cryptography Settings */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-lg space-y-4">
          <div className="text-xs font-bold text-slate-200 uppercase tracking-wider border-b border-slate-800 pb-2 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" /> CRYPTOGRAPHY & SECURITY
          </div>

          <div className="space-y-2 font-mono text-xs">
            <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded border border-slate-800">
              <span className="text-slate-400">ENCRYPTION SUITE:</span>
              <span className="text-emerald-400 font-bold">AES-256-GCM / SHA-256</span>
            </div>
            <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded border border-slate-800">
              <span className="text-slate-400">HARDWARE SECURITY MODULE:</span>
              <span className="text-cyan-400 font-bold">HSM-ACTIVE (FIPS 140-2)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
