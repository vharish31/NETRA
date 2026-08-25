import React, { useState } from 'react';
import { useInvestigationStore, type UserRole } from '../store/useInvestigationStore';
import {
  Shield,
  Lock,
  User,
  Eye,
  EyeOff,
  AlertTriangle,
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useInvestigationStore();

  const [selectedRole, setSelectedRole] = useState<UserRole>('SP');
  const [username, setUsername] = useState<string>('sp_officer');
  const [password, setPassword] = useState<string>('SP@NETRA2026');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setErrorMessage(null);
    if (role === 'ADMIN') {
      setUsername('admin');
      setPassword('Admin@NETRA2026');
    } else if (role === 'DSP') {
      setUsername('dsp_officer');
      setPassword('DSP@NETRA2026');
    } else if (role === 'SP') {
      setUsername('sp_officer');
      setPassword('SP@NETRA2026');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const result = login(username, password, selectedRole);
    if (!result.success && result.message) {
      setErrorMessage(result.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#030712] cyber-map-bg flex flex-col justify-between items-center p-4 font-mono text-xs select-none relative overflow-hidden">
      {/* =========================================================
         BACKGROUND LAYER 1: AMBIENT LIGHT & MATRIX CODE STREAMS
         ========================================================= */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-gradient-to-tr from-[#20C8F4]/12 via-[#2388FF]/10 to-[#7867F5]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Falling Matrix Binary Code Columns (Left & Right) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex justify-between px-10 text-[10px] text-[#20C8F4]/25 leading-none select-none font-mono">
        <div className="space-y-4 animate-matrix-stream hidden sm:block">
          <div>01101001 10010110</div>
          <div>10100110 01101001</div>
          <div>00110101 11001010</div>
          <div>11010010 01011001</div>
          <div>01001101 10110100</div>
          <div>10110010 00101101</div>
        </div>
        <div className="space-y-4 animate-matrix-stream hidden sm:block">
          <div>10010110 01101001</div>
          <div>01101001 11010010</div>
          <div>11001010 00110101</div>
          <div>01011001 10100110</div>
          <div>10110100 01001101</div>
          <div>00101101 10110010</div>
        </div>
      </div>

      {/* =========================================================
         BACKGROUND LAYER 2: FLOATING DIGITAL PARTICLES
         ========================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[20%] w-2 h-2 rounded-full bg-[#20C8F4]/60 shadow-[0_0_8px_#20C8F4] animate-float-particle-1" />
        <div className="absolute top-[30%] right-[18%] w-1.5 h-1.5 rounded-full bg-[#2388FF]/70 shadow-[0_0_6px_#2388FF] animate-float-particle-2" />
        <div className="absolute bottom-[28%] left-[16%] w-2.5 h-2.5 rounded-full bg-[#19D3C5]/50 shadow-[0_0_10px_#19D3C5] animate-float-particle-3" />
        <div className="absolute bottom-[38%] right-[22%] w-2 h-2 rounded-full bg-[#7867F5]/60 shadow-[0_0_8px_#7867F5] animate-float-particle-1" />
      </div>

      {/* =========================================================
         MAIN CENTER CONTAINER: SHIELD & LOGIN CARD ALIGNED PERFECTLY
         ========================================================= */}
      <div className="relative w-full max-w-[708px] min-h-[680px] flex items-center justify-center my-auto z-10">
        {/* STATIONARY 3D CYBER SECURITY SHIELD & GROUND RINGS SVG BACKDROP */}
        <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
          <div className="w-[628px] h-[750px] sm:w-[708px] sm:h-[820px] md:w-[768px] md:h-[880px] relative flex items-center justify-center">
            <svg viewBox="0 0 500 620" className="w-full h-full filter drop-shadow-[0_0_35px_rgba(32,200,244,0.35)]">
              <defs>
                {/* Shield Body Fill Gradient */}
                <linearGradient id="refShieldBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0A1424" stopOpacity="0.88" />
                  <stop offset="50%" stopColor="#050B14" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#0A1424" stopOpacity="0.88" />
                </linearGradient>

                {/* Cyan Edge Stroke Gradient */}
                <linearGradient id="refCyanStroke" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#20C8F4" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#2388FF" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#19D3C5" stopOpacity="0.9" />
                </linearGradient>

                {/* Scan Beam Gradient */}
                <linearGradient id="refScanBeam" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#20C8F4" stopOpacity="0" />
                  <stop offset="50%" stopColor="#20C8F4" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#20C8F4" stopOpacity="0" />
                </linearGradient>

                {/* Hexagon Pattern */}
                <pattern id="refHexPattern" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 12 0 L 24 6 L 24 18 L 12 24 L 0 18 L 0 6 Z" fill="none" stroke="#20C8F4" strokeWidth="0.5" strokeOpacity="0.09" />
                </pattern>
              </defs>

              {/* RADIATING 3D GROUND SECURITY WAVES */}
              <g className="animate-pulse-ground">
                <ellipse cx="250" cy="540" rx="230" ry="60" fill="none" stroke="#20C8F4" strokeWidth="2.5" strokeOpacity="0.85" />
                <ellipse cx="250" cy="540" rx="180" ry="46" fill="none" stroke="#2388FF" strokeWidth="1.8" strokeDasharray="12 6" strokeOpacity="0.65" />
                <ellipse cx="250" cy="540" rx="130" ry="32" fill="none" stroke="#19D3C5" strokeWidth="1.5" strokeOpacity="0.55" />
                <ellipse cx="250" cy="540" rx="80" ry="20" fill="none" stroke="#20C8F4" strokeWidth="1" strokeOpacity="0.45" />
              </g>

              {/* OUTER HOLOGRAPHIC SHIELD GEOMETRY */}
              <path
                d="M 250 20 L 440 65 L 440 370 C 440 490 250 565 250 565 C 250 565 60 490 60 370 L 60 65 Z"
                fill="url(#refShieldBgGrad)"
                stroke="url(#refCyanStroke)"
                strokeWidth="2.8"
              />

              {/* INNER SHIELD OUTLINE 1 */}
              <path
                d="M 250 40 L 420 80 L 420 355 C 420 470 250 540 250 540 C 250 540 80 470 80 355 L 80 80 Z"
                fill="none"
                stroke="#20C8F4"
                strokeWidth="1.4"
                strokeOpacity="0.5"
                strokeDasharray="10 5"
              />

              {/* INNER SHIELD OUTLINE 2 */}
              <path
                d="M 250 60 L 400 95 L 400 340 C 400 450 250 515 250 515 C 250 515 100 450 100 340 L 100 95 Z"
                fill="none"
                stroke="#2388FF"
                strokeWidth="1"
                strokeOpacity="0.35"
              />

              {/* HEXAGON GRID OVERLAY */}
              <path
                d="M 250 20 L 440 65 L 440 370 C 440 490 250 565 250 565 C 250 565 60 490 60 370 L 60 65 Z"
                fill="url(#refHexPattern)"
              />

              {/* CROSSHAIR GRID LINES */}
              <line x1="250" y1="40" x2="250" y2="530" stroke="#20C8F4" strokeWidth="0.75" strokeOpacity="0.22" strokeDasharray="4 4" />
              <line x1="70" y1="260" x2="430" y2="260" stroke="#20C8F4" strokeWidth="0.75" strokeOpacity="0.22" strokeDasharray="4 4" />

              {/* SECURITY SCAN LIGHT BEAM */}
              <g className="animate-security-scan">
                <rect x="60" y="0" width="380" height="28" fill="url(#refScanBeam)" />
                <line x1="60" y1="14" x2="440" y2="14" stroke="#20C8F4" strokeWidth="1.8" strokeOpacity="0.85" />
              </g>
            </svg>
          </div>
        </div>

        {/* FOREGROUND LAYER: LOGIN CARD SHIFTED UP FURTHER INSIDE SHIELD BACKDROP */}
        <div className="w-full max-w-[390px] bg-[#0A1424]/92 backdrop-blur-2xl border border-[#20C8F4]/35 hover:border-[#20C8F4]/60 rounded-3xl p-5 sm:p-6 space-y-4 shadow-[0_0_40px_rgba(5,11,20,0.9)] relative z-10 transition-all my-auto -translate-y-12">
          {/* Subtle Cyan Edge Reflection */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#20C8F4]/20 via-transparent to-[#2388FF]/20 rounded-3xl blur opacity-75 pointer-events-none" />

          {/* Top Header Section */}
          <div className="relative text-center space-y-2">
            {/* Central Shield Emblem */}
            <div className="pt-0.5">
              <div className="relative w-14 h-14 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 border border-[#20C8F4]/30 rounded-full animate-ping opacity-25" />
                <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-[#20C8F4]/25 via-[#0A1424] to-[#2388FF]/20 border border-[#20C8F4] flex items-center justify-center text-[#20C8F4] shadow-lg shadow-[#20C8F4]/30">
                  <Shield className="w-7 h-7 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
                </div>
              </div>
            </div>

            {/* Titles */}
            <div className="space-y-1">
              <h1 className="text-base font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                SECURE INTELLIGENCE ACCESS
              </h1>
              <p className="text-[10px] text-slate-400 font-sans tracking-tight">
                Restricted to Authorized Law Enforcement Personnel
              </p>
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#20C8F4] to-[#2388FF] mx-auto rounded-full mt-1.5 shadow-sm shadow-[#20C8F4]/50" />
            </div>
          </div>

          {/* SELECT AUTHORIZED ROLE Section */}
          <div className="space-y-2">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2">
              <span className="text-[#20C8F4]">• •</span> SELECT AUTHORIZED ROLE <span className="text-[#20C8F4]">• •</span>
            </div>

            {/* 3 Role Selection Cards */}
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { role: 'ADMIN' as const, label: 'ADMIN', title: 'SYSTEM ADMINISTRATOR', icon: User },
                  { role: 'DSP' as const, label: 'DSP', title: 'DEPUTY SUPERINTENDENT OF POLICE', icon: Shield },
                  { role: 'SP' as const, label: 'SP', title: 'SUPERINTENDENT OF POLICE', icon: Shield },
                ]
              ).map((item) => {
                const IconComp = item.icon;
                const isSelected = selectedRole === item.role;

                return (
                  <div
                    key={item.role}
                    onClick={() => handleRoleSelect(item.role)}
                    className={`p-2.5 rounded-xl border text-center space-y-1 cursor-pointer transition-all relative ${
                      isSelected
                        ? 'bg-[#20C8F4]/15 border-[#20C8F4] text-white shadow-lg shadow-[#20C8F4]/20'
                        : 'bg-[#050B14] border-[#162032] text-slate-400 hover:border-[#2388FF]/60 hover:bg-[#0A1424]'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-[#20C8F4] text-[#050B14] flex items-center justify-center text-[9px] font-extrabold shadow-sm shadow-[#20C8F4]/50">
                        ✓
                      </div>
                    )}
                    <IconComp
                      className={`w-4 h-4 mx-auto transition-transform ${
                        isSelected ? 'text-[#20C8F4]' : 'text-slate-400'
                      }`}
                    />
                    <div>
                      <div className="font-extrabold text-[10px] tracking-wider">{item.label}</div>
                      <div className="text-[7.5px] text-slate-400 font-sans leading-tight mt-0.5 truncate">
                        {item.title}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleSubmit} className="space-y-3 pt-0.5">
            {/* OFFICER ID / USERNAME */}
            <div className="space-y-1">
              <label className="text-[9.5px] text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#20C8F4]" /> OFFICER ID / USERNAME
              </label>
              <div className="relative flex items-center group">
                <div className="absolute left-0 top-0 bottom-0 w-9 border-r border-[#162032] group-focus-within:border-[#20C8F4] flex items-center justify-center text-slate-400 transition-colors">
                  <User className="w-3.5 h-3.5 text-[#20C8F4]" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter Officer ID or Username"
                  required
                  className="w-full bg-[#050B14] border border-[#162032] focus:border-[#20C8F4] focus:shadow-[0_0_15px_rgba(32,200,244,0.2)] rounded-xl pl-11 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all font-mono"
                />
              </div>
            </div>

            {/* SECURITY KEY / PASSWORD */}
            <div className="space-y-1">
              <label className="text-[9.5px] text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#20C8F4]" /> SECURITY KEY / PASSWORD
              </label>
              <div className="relative flex items-center group">
                <div className="absolute left-0 top-0 bottom-0 w-9 border-r border-[#162032] group-focus-within:border-[#20C8F4] flex items-center justify-center text-slate-400 transition-colors">
                  <Lock className="w-3.5 h-3.5 text-[#20C8F4]" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  required
                  className="w-full bg-[#050B14] border border-[#162032] focus:border-[#20C8F4] focus:shadow-[0_0_15px_rgba(32,200,244,0.2)] rounded-xl pl-11 pr-9 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-slate-400 hover:text-slate-200 cursor-pointer p-1"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Checkbox Row */}
            <div className="flex items-center justify-between text-[10.5px] font-sans pt-0.5">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer hover:text-slate-200 transition-colors">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  className="rounded accent-[#20C8F4] bg-[#050B14] border-[#162032]"
                />
                <span>Show Password</span>
              </label>

              <button type="button" className="text-[#20C8F4] hover:underline cursor-pointer font-mono text-[9.5px]">
                Forgot Security Key?
              </button>
            </div>

            {errorMessage && (
              <div className="bg-[#FF3B4E]/10 border border-[#FF3B4E]/40 p-2.5 rounded-xl flex items-center gap-2 text-[#FF3B4E] text-[10.5px] font-sans">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Primary Action Button */}
            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-[#20C8F4] via-[#2388FF] to-[#7867F5] hover:from-[#20C8F4]/90 hover:to-[#7867F5]/90 text-[#050B14] font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xl shadow-[#20C8F4]/25 hover:shadow-[#20C8F4]/40 flex items-center justify-center gap-2 cursor-pointer mt-2.5 font-mono"
            >
              <Lock className="w-3.5 h-3.5" /> AUTHENTICATE & ACCESS SYSTEM
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
