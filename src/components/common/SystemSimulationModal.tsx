import React from 'react';
import { useApp } from '../../context/AppContext';
import { Cpu, RefreshCw, Trash2, RotateCcw, CheckCircle2, Server, Database, Shield, Sliders, AlertTriangle } from 'lucide-react';

export const SystemSimulationModal: React.FC = () => {
  const {
    isDevModalOpen,
    setDevModalOpen,
    cacheStats,
    settings,
    updateSettings,
    resetDemoData,
    refreshCacheStats,
    showToast,
  } = useApp();

  if (!isDevModalOpen) return null;

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset the demo environment to initial seed data? All custom appointments and modifications will be restored.')) {
      resetDemoData();
      setDevModalOpen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-teal-500/20 text-teal-300 rounded-xl border border-teal-500/30">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold">System Simulation & Cache Control</h2>
              <p className="text-xs text-slate-400">Frontend Mock Service Layer Architecture</p>
            </div>
          </div>
          <button
            onClick={() => setDevModalOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-600">
          {/* Status Indicators */}
          <div>
            <h3 className="font-semibold text-slate-800 mb-3 text-sm flex items-center gap-2">
              <Server className="w-4 h-4 text-teal-600" />
              Runtime Architecture Status
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Backend</span>
                <span className="font-medium text-emerald-600 flex items-center gap-1.5 mt-1 text-xs">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Simulated
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Database</span>
                <span className="font-medium text-emerald-600 flex items-center gap-1.5 mt-1 text-xs">
                  <Database className="w-3.5 h-3.5" /> Local Cache
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Auth Engine</span>
                <span className="font-medium text-emerald-600 flex items-center gap-1.5 mt-1 text-xs">
                  <Shield className="w-3.5 h-3.5" /> Demo Accounts
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">ML Model</span>
                <span className="font-medium text-teal-600 flex items-center gap-1.5 mt-1 text-xs">
                  <Cpu className="w-3.5 h-3.5" /> Simulated Inference
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Network Delay</span>
                <span className="font-medium text-slate-800 mt-1 text-xs block">
                  {settings.simulationDelayMs} ms
                </span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Error Mode</span>
                <span className={`font-medium mt-1 text-xs flex items-center gap-1 ${settings.forceErrorMode ? 'text-rose-600' : 'text-slate-500'}`}>
                  {settings.forceErrorMode ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
          </div>

          {/* Cache Metrics */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-2">
                <Database className="w-4 h-4 text-teal-600" />
                Live Web Cache Statistics
              </h3>
              <button
                onClick={refreshCacheStats}
                className="text-xs text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Refresh Stats
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
              <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100">
                <div className="text-base font-bold text-teal-700">{cacheStats.patientsCount}</div>
                <div className="text-[10px] text-slate-500 font-medium">Patients</div>
              </div>
              <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100">
                <div className="text-base font-bold text-teal-700">{cacheStats.doctorsCount}</div>
                <div className="text-[10px] text-slate-500 font-medium">Doctors</div>
              </div>
              <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100">
                <div className="text-base font-bold text-teal-700">{cacheStats.appointmentsCount}</div>
                <div className="text-[10px] text-slate-500 font-medium">Appointments</div>
              </div>
              <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100">
                <div className="text-base font-bold text-teal-700">{cacheStats.prescriptionsCount}</div>
                <div className="text-[10px] text-slate-500 font-medium">Prescriptions</div>
              </div>
              <div className="p-3 bg-teal-50/50 rounded-xl border border-teal-100 col-span-2 sm:col-span-1">
                <div className="text-base font-bold text-teal-700">{cacheStats.notificationsCount}</div>
                <div className="text-[10px] text-slate-500 font-medium">Notifications</div>
              </div>
            </div>
          </div>

          {/* Simulation Controls */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h3 className="font-semibold text-slate-800 text-sm flex items-center gap-2">
              <Sliders className="w-4 h-4 text-teal-600" />
              Adjust Simulation Parameters
            </h3>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <label className="text-slate-700 font-medium">Artificial API Delay (ms):</label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="100"
                    max="2000"
                    step="100"
                    value={settings.simulationDelayMs}
                    onChange={(e) => updateSettings({ simulationDelayMs: Number(e.target.value) })}
                    className="w-28 accent-teal-600"
                  />
                  <span className="w-12 text-right font-semibold text-slate-800">
                    {settings.simulationDelayMs}ms
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 py-1">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span className="text-slate-700 font-medium">Simulate Random API Errors (20% chance):</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.forceErrorMode}
                  onChange={(e) => updateSettings({ forceErrorMode: e.target.checked })}
                  className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={handleResetData}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-medium text-xs transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Seed Data
          </button>

          <button
            onClick={() => setDevModalOpen(false)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-medium text-xs transition-colors"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
};
