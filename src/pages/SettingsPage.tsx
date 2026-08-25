import React, { useState } from 'react';
import { Settings, Lock, Sliders, ShieldCheck, Database, Cpu, Key, Radio, CheckCircle2 } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [autoCorrelate, setAutoCorrelate] = useState(true);
  const [highSensMode, setHighSensMode] = useState(true);
  const [liveStreamAlerts, setLiveStreamAlerts] = useState(true);
  const [anprGatewayActive, setAnprGatewayActive] = useState(true);

  return (
    <div className="space-y-6 max-w-5xl mx-auto font-mono text-xs select-none pb-10 animate-fade-in-up">
      {/* =========================================================
         HERO COMMAND BAR HEADER
         ========================================================= */}
      <div className="bg-gradient-to-r from-[#0A1424] via-[#0D1B2E] to-[#050B14] border border-[#20C8F4]/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        {/* Glowing Background Radial Atmosphere */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#20C8F4]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#2388FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#20C8F4]/20 via-[#0A1424] to-[#2388FF]/20 border border-[#20C8F4] flex items-center justify-center text-[#20C8F4] shadow-lg shadow-[#20C8F4]/20">
                <Settings className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    WORKSTATION CONFIGURATION & SYSTEM PARAMETERS
                  </h1>
                  <span className="bg-[#20C8F4]/15 border border-[#20C8F4]/40 text-[#20C8F4] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    SYSTEM ADMIN
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-2xl">
                  Configure correlation algorithm thresholds, legal intercept gateways, encryption keys, and Section 65B evidence retention parameters.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">HSM STATUS</div>
              <div className="text-sm font-bold text-[#19D3C5] flex items-center gap-1.5 justify-center">
                <CheckCircle2 className="w-4 h-4 text-[#19D3C5]" /> FIPS 140-2 ACTIVE
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         SETTINGS CARDS GRID
         ========================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Intelligence Engine Settings */}
        <div className="bg-[#0A1424]/90 border border-[#162032] p-6 rounded-2xl space-y-5 shadow-2xl">
          <div className="text-xs font-extrabold text-slate-100 uppercase tracking-wider border-b border-[#162032] pb-3 flex items-center gap-2 font-mono">
            <Sliders className="w-4 h-4 text-[#20C8F4]" /> CORRELATION ALGORITHM CONFIG
          </div>

          <div className="space-y-4 font-sans text-xs">
            <div className="flex items-center justify-between p-3.5 bg-[#050B14] rounded-xl border border-[#162032]">
              <div>
                <div className="font-bold text-slate-100">Auto Cross-Domain Correlation</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Trigger link analysis on new evidence ingestion</div>
              </div>
              <input
                type="checkbox"
                checked={autoCorrelate}
                onChange={() => setAutoCorrelate(!autoCorrelate)}
                className="accent-[#20C8F4] w-4 h-4 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-[#050B14] rounded-xl border border-[#162032]">
              <div>
                <div className="font-bold text-slate-100">High Sensitivity Anomaly Detection</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Flag statistical variances exceeding +3.5 Z-score</div>
              </div>
              <input
                type="checkbox"
                checked={highSensMode}
                onChange={() => setHighSensMode(!highSensMode)}
                className="accent-[#20C8F4] w-4 h-4 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-[#050B14] rounded-xl border border-[#162032]">
              <div>
                <div className="font-bold text-slate-100">Live Intercept Push Notifications</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Push high priority CDR burst alerts to investigator UI</div>
              </div>
              <input
                type="checkbox"
                checked={liveStreamAlerts}
                onChange={() => setLiveStreamAlerts(!liveStreamAlerts)}
                className="accent-[#20C8F4] w-4 h-4 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 bg-[#050B14] rounded-xl border border-[#162032]">
              <div>
                <div className="font-bold text-slate-100">Tricity ANPR Highway Gateway Sync</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Real-time toll camera vehicle plate recognition feeds</div>
              </div>
              <input
                type="checkbox"
                checked={anprGatewayActive}
                onChange={() => setAnprGatewayActive(!anprGatewayActive)}
                className="accent-[#20C8F4] w-4 h-4 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Security & Cryptography Settings */}
        <div className="bg-[#0A1424]/90 border border-[#162032] p-6 rounded-2xl space-y-5 shadow-2xl">
          <div className="text-xs font-extrabold text-slate-100 uppercase tracking-wider border-b border-[#162032] pb-3 flex items-center gap-2 font-mono">
            <Lock className="w-4 h-4 text-[#19D3C5]" /> CRYPTOGRAPHY & SECURITY VAULT
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center bg-[#050B14] p-3.5 rounded-xl border border-[#162032]">
              <span className="text-slate-400">ENCRYPTION SUITE:</span>
              <span className="text-[#19D3C5] font-bold">AES-256-GCM / SHA-256</span>
            </div>
            <div className="flex justify-between items-center bg-[#050B14] p-3.5 rounded-xl border border-[#162032]">
              <span className="text-slate-400">HARDWARE SECURITY MODULE:</span>
              <span className="text-[#20C8F4] font-bold">HSM-ACTIVE (FIPS 140-2)</span>
            </div>
            <div className="flex justify-between items-center bg-[#050B14] p-3.5 rounded-xl border border-[#162032]">
              <span className="text-slate-400">EVIDENCE RETENTION VAULT:</span>
              <span className="text-slate-200 font-bold">7 YEARS (SEC 65B)</span>
            </div>
            <div className="flex justify-between items-center bg-[#050B14] p-3.5 rounded-xl border border-[#162032]">
              <span className="text-slate-400">AUDIT LOG IMMUTABILITY:</span>
              <span className="text-[#7867F5] font-bold">BLOCKCHAIN SEALED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
