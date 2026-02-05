import React from 'react';
import { ALERTS_DATA } from '../data/mockData';
import { AlertTriangle, Filter, Search, CheckCircle, Clock, User, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';

const Alerts = () => {

    const LifecycleVisual = ({ stage }) => {
        const stages = ['detected', 'acknowledged', 'assigned', 'fixed', 'verified'];
        const currentIdx = stages.indexOf(stage);

        return (
            <div className="flex items-center w-full max-w-xs mt-3 space-x-1">
                {stages.map((s, idx) => (
                    <div key={s} className="flex flex-col items-center flex-1 group relative">
                        {/* Tooltip on hover could go here */}
                        <div className={clsx(
                            "h-1.5 w-full rounded-full mb-1 transition-all duration-500",
                            idx < currentIdx ? "bg-green-500" : idx === currentIdx ? "bg-blue-500 animate-pulse scale-y-125" : "bg-slate-200"
                        )}></div>
                        <span className={clsx(
                            "text-[9px] uppercase font-bold tracking-tighter transition-colors",
                            idx <= currentIdx ? "text-slate-600" : "text-slate-300"
                        )}>{s}</span>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="flex flex-col gap-6 fade-in w-full">
            {/* Header & Controls */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold mb-1 text-slate-800">Alerts & Monitoring</h2>
                    <p className="text-muted text-sm">Real-time safety alerts with full audit lifecycle.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search size={16} className="absolute left-3 top-3 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search alerts..."
                            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg w-64 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-sm"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors text-sm font-medium text-slate-700 shadow-sm">
                        <Filter size={16} /> Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors text-sm font-medium shadow-sm">
                        Export Report
                    </button>
                </div>
            </div>

            {/* Alerts List */}
            <div className="card p-0 overflow-hidden border-slate-200">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider text-slate-500 w-[30%]">Alert Details</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider text-slate-500 w-[25%]">Lifecycle Tracking</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider text-slate-500">Ownership</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider text-slate-500">SLA Deadline</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider text-slate-500 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {ALERTS_DATA.map((alert) => (
                            <tr key={alert.id} className="hover:bg-slate-50/80 transition-colors group">
                                <td className="p-4 align-top">
                                    <div className={clsx(
                                        "flex items-center gap-2 font-bold mb-1",
                                        alert.severity === 'Critical' ? "text-red-600" :
                                            alert.severity === 'High' ? "text-orange-600" : "text-blue-600"
                                    )}>
                                        <AlertTriangle size={16} />
                                        {alert.type}
                                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200 font-mono">{alert.crossingId}</span>
                                    </div>
                                    <div className="text-sm text-slate-600 leading-snug mb-1">{alert.description}</div>
                                    <div className="text-xs text-slate-400 font-medium">{alert.timestamp}</div>
                                </td>
                                <td className="p-4 align-top">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-[10px] font-bold text-slate-500 uppercase">Current Stage</span>
                                        <span className="text-xs font-bold text-slate-700">{alert.lifecycle}</span>
                                    </div>
                                    <LifecycleVisual stage={alert.lifecycle} />
                                </td>
                                <td className="p-4 align-top">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-xs font-bold border border-indigo-100 shadow-sm">
                                            {alert.assignee.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-slate-700">{alert.assignee}</div>
                                            <div className="text-xs text-slate-400">Assignee</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4 align-top">
                                    <div className={clsx(
                                        "flex items-center gap-1.5 font-mono text-xs px-2 py-1 rounded inline-block",
                                        alert.slaDeadline.includes("remaining") ? "bg-red-50 text-red-600 font-bold border border-red-100" : "bg-green-50 text-green-600 font-medium border border-green-100"
                                    )}>
                                        <Clock size={14} />
                                        {alert.slaDeadline}
                                    </div>
                                </td>
                                <td className="p-4 align-top text-right">
                                    <button className="text-slate-400 hover:text-blue-600 transition-colors p-2 hover:bg-blue-50 rounded-full">
                                        <ArrowRight size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Alerts;
