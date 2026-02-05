import React, { useState } from 'react';
import { PARTNER_STATS } from '../data/mockData';
import StatsCard from '../components/Dashboard/StatsCard';
import { Heart, Activity, TrendingDown, Award, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';
import { clsx } from 'clsx';

const Partners = () => {
    const [simulationMode, setSimulationMode] = useState(false);

    return (
        <div className="flex flex-col gap-6 fade-in w-full">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold mb-1 text-slate-800">Partner Impact Report</h2>
                    <p className="text-muted text-sm">Measuring the social and economic impact of your contributions.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setSimulationMode(!simulationMode)}
                        className={clsx(
                            "px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-all shadow-sm",
                            simulationMode ? "bg-slate-800 text-white shadow-lg ring-4 ring-slate-200" : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 hover:shadow-md"
                        )}
                    >
                        {simulationMode ? <Zap size={16} className="text-yellow-400" /> : <Activity size={16} />}
                        {simulationMode ? "Exit Risk Simulation" : "Simulate Funding Risk"}
                    </button>
                </div>
            </div>

            {/* Simulation Banner */}
            {simulationMode && (
                <div className="bg-slate-900 text-white p-8 rounded-2xl animate-fade-in shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <AlertTriangle size={120} />
                    </div>

                    <div className="flex items-start gap-6 relative z-10">
                        <div className="p-4 bg-red-500/20 rounded-xl text-red-500 backdrop-blur-sm border border-red-500/30">
                            <AlertTriangle size={40} />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-2xl font-bold text-red-400 mb-2">Scenario: Funding Withdrawal</h3>
                            <p className="text-slate-300 mb-6 text-lg">Without monthly maintenance support, system uptime is projected to drop to <span className="text-white font-bold">65%</span> within 3 months.</p>

                            <div className="grid grid-cols-2 gap-8 max-w-2xl">
                                <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                                    <div className="text-sm text-slate-400 mb-1">Projected Accident Increase</div>
                                    <div className="text-3xl font-bold text-white flex items-center gap-3">
                                        +240% <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">CRITICAL</span>
                                    </div>
                                </div>
                                <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                                    <div className="text-sm text-slate-400 mb-1">Risk Premium Spike</div>
                                    <div className="text-3xl font-bold text-white">₹1.2 Cr <span className="text-slate-500 text-sm font-normal">/ yr</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Impact Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Accident Reduction"
                    value={simulationMode ? "-12%" : PARTNER_STATS.accidentReduction}
                    icon={TrendingDown}
                    color={simulationMode ? "red" : "teal"}
                    trend={simulationMode ? "up" : "down"}
                    trendValue={simulationMode ? "Reversal Risk" : "Year over Year"}
                />
                <StatsCard
                    title="Lives Protected (Est.)"
                    value={PARTNER_STATS.livesProtectedEst}
                    icon={Heart}
                    color="red"
                />
                <StatsCard
                    title="System Uptime"
                    value={simulationMode ? "65%" : PARTNER_STATS.uptime}
                    icon={Activity}
                    color={simulationMode ? "red" : "blue"}
                />
                <StatsCard
                    title="Social Credit Score"
                    value="Platinum"
                    icon={Award}
                    color="amber"
                    trend="up"
                    trendValue="Top 1%"
                />
            </div>

            {/* Trust & Verification */}
            <div className="card border-emerald-100 bg-emerald-50/30">
                <h3 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
                    <ShieldCheck className="text-emerald-600" /> Verification Trail
                </h3>
                <div className="flex items-center gap-4 p-5 bg-white border border-emerald-100 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
                        <ShieldCheck size={28} />
                    </div>
                    <div>
                        <h4 className="font-bold text-emerald-900 text-lg">Blockchain Verified Impact</h4>
                        <p className="text-sm text-emerald-700 mt-1">All data is cryptographically signed by sensors and maintenance logs. <span className="font-mono bg-emerald-100 px-1 py-0.5 rounded text-emerald-800 text-xs">Audit hash: 0x7f...3a2d</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Partners;
