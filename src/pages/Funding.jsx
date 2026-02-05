import React, { useState } from 'react';
import { FUNDING_STATS } from '../data/mockData';
import StatsCard from '../components/Dashboard/StatsCard';
import { Banknote, FileCheck, AlertOctagon, TrendingUp, Download, Lock, ShieldAlert, BadgeCent } from 'lucide-react';
import { clsx } from 'clsx';

const Funding = () => {
    const [enforcementMode, setEnforcementMode] = useState(false);

    return (
        <div className="flex flex-col gap-6 fade-in w-full">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold mb-1 text-slate-800">Funding & SLA Enforcement</h2>
                    <p className="text-muted text-sm">Financial oversight and automated vendor accountability.</p>
                </div>
                <div className="flex items-center gap-3 bg-white p-1.5 rounded-full border border-slate-200 shadow-sm">
                    <span className={clsx("text-xs font-bold px-3 uppercase tracking-wide", enforcementMode ? "text-red-600" : "text-slate-500")}>
                        {enforcementMode ? "Enforcement Active" : "Monitoring Only"}
                    </span>
                    <button
                        onClick={() => setEnforcementMode(!enforcementMode)}
                        className={clsx(
                            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
                            enforcementMode ? "bg-red-600 focus:ring-red-500" : "bg-slate-200 focus:ring-slate-400"
                        )}
                    >
                        <span className={clsx(
                            "inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm",
                            enforcementMode ? "translate-x-6" : "translate-x-1"
                        )} />
                    </button>
                </div>
            </div>

            {/* Enforcement Banner */}
            {enforcementMode && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between animate-fade-in shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="bg-red-100 p-3 rounded-full text-red-600 shadow-sm animate-pulse">
                            <Lock size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-red-900 text-lg">Payment Auto-Hold Active</h3>
                            <p className="text-sm text-red-700">Payments to <span className="font-bold">SafetyFirst Infra</span> are paused due to 2 outstanding critical alerts.</p>
                        </div>
                    </div>
                    <button className="bg-red-600 text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-red-700 shadow-sm transition-all hover:shadow-md">
                        Review & Approve Override
                    </button>
                </div>
            )}

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    title="Monthly Maint. Cost"
                    value={FUNDING_STATS.monthlyCost}
                    icon={Banknote}
                    color="blue"
                />
                <StatsCard
                    title="SLA Compliance"
                    value={FUNDING_STATS.slaCompliance}
                    icon={FileCheck}
                    color="teal"
                    trend="up"
                    trendValue="+2%"
                />
                <StatsCard
                    title="Deducted Penalties"
                    value={FUNDING_STATS.penalties}
                    icon={BadgeCent}
                    color="red"
                    trend="up"
                    trendValue="₹15k this month"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Funding Sources Map */}
                <div className="card h-full">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Funding Allocation</h3>
                    <div className="flex flex-col gap-6">
                        {FUNDING_STATS.sources.map((source, index) => (
                            <div key={index}>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="font-bold text-slate-700">{source.name}</span>
                                    <span className="font-mono font-medium text-slate-600">{source.amount} <span className="text-slate-400">({source.percentage}%)</span></span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-1000 ease-out"
                                        style={{
                                            width: `${source.percentage}%`,
                                            backgroundColor: index === 0 ? 'var(--blue-600)' : index === 1 ? 'var(--teal-500)' : 'var(--amber-500)'
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 p-4 bg-slate-50 border border-slate-100 rounded-lg text-sm text-slate-600">
                        <div className="flex items-center gap-2 mb-2 text-slate-800 font-bold">
                            <ShieldAlert size={18} className="text-blue-600" /> Automated Enforcement Rule
                        </div>
                        <p className="leading-relaxed">If SLA drops below 90%, <span className="font-bold text-red-600">20% of the invoice</span> is automatically withheld until resolution is verified by the system.</p>
                    </div>
                </div>

                {/* SLA Violations / Penalties */}
                <div className="card h-full">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Penalty Ledger</h3>
                    <div className="overflow-hidden rounded-lg border border-slate-200">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                                <tr>
                                    <th className="px-4 py-3 font-semibold uppercase text-xs">Vendor</th>
                                    <th className="px-4 py-3 font-semibold uppercase text-xs">Breach</th>
                                    <th className="px-4 py-3 font-semibold uppercase text-xs text-right">Deduction</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <tr className={enforcementMode ? "bg-red-50/50" : "hover:bg-slate-50"}>
                                    <td className="px-4 py-4 font-bold text-slate-700">SafetyFirst Infra</td>
                                    <td className="px-4 py-4 text-slate-600">Response time &gt; 4hrs <span className="text-xs text-slate-400 ml-1">(LC-5521)</span></td>
                                    <td className="px-4 py-4 text-right font-bold text-red-600 font-mono">- ₹15,000</td>
                                </tr>
                                <tr className="hover:bg-slate-50">
                                    <td className="px-4 py-4 font-bold text-slate-700">RailTech Solutions</td>
                                    <td className="px-4 py-4 text-slate-600">Uptime &lt; 98% <span className="text-xs text-slate-400 ml-1">(LC-3390)</span></td>
                                    <td className="px-4 py-4 text-right font-bold text-red-600 font-mono">- ₹30,000</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <button className="mt-6 w-full py-3 border border-dashed border-slate-300 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 hover:border-slate-400 transition-colors flex items-center justify-center gap-2">
                        <Download size={18} /> Download Financial Audit Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Funding;
