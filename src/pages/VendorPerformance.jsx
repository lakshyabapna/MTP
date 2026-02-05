import React from 'react';
import { VENDOR_DATA } from '../data/mockData';
import { Trophy, Clock, AlertOctagon, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { clsx } from 'clsx';
import StatsCard from '../components/Dashboard/StatsCard';

const VendorPerformance = () => {
    return (
        <div className="flex flex-col gap-6 fade-in w-full">
            <div>
                <h2 className="text-2xl font-bold mb-1 text-slate-800">Vendor Performance</h2>
                <p className="text-muted text-sm">Accountability tracking and competitive benchmarking.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    title="Best Performer"
                    value="RailTech"
                    icon={Trophy}
                    color="amber"
                    trend="up"
                    trendValue="96% SLA"
                />
                <StatsCard
                    title="Avg Response"
                    value="42 mins"
                    icon={Clock}
                    color="blue"
                    trend="down"
                    trendValue="Improved"
                />
                <StatsCard
                    title="Contract Risk"
                    value="1 High"
                    icon={AlertOctagon}
                    color="red"
                />
            </div>

            <div className="card p-0 overflow-hidden border-slate-200">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="font-bold text-slate-700">Vendor Scorecard</h3>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                        <tr>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider w-16 text-center">Rank</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider">Vendor Name</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider w-1/4">SLA Score</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider">Avg Response</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider">Penalties</th>
                            <th className="p-4 font-semibold text-xs uppercase tracking-wider">Contract Risk</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {VENDOR_DATA.sort((a, b) => a.rank - b.rank).map((vendor) => (
                            <tr key={vendor.name} className="hover:bg-slate-50/80 transition-colors group">
                                <td className="p-4 text-center">
                                    <div className={clsx(
                                        "w-8 h-8 rounded-full flex items-center justify-center font-bold mx-auto shadow-sm",
                                        vendor.rank === 1 ? "bg-amber-100 text-amber-700 border border-amber-200" :
                                            vendor.rank === 2 ? "bg-slate-200 text-slate-600 border border-slate-300" : "bg-orange-100 text-orange-700 border border-orange-200"
                                    )}>
                                        #{vendor.rank}
                                    </div>
                                </td>
                                <td className="p-4 font-bold text-slate-700">{vendor.name}</td>
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
                                            <div
                                                className={clsx("h-full rounded-full transition-all duration-500", parseInt(vendor.slaScore) > 90 ? "bg-green-500" : "bg-orange-500")}
                                                style={{ width: vendor.slaScore }}
                                            ></div>
                                        </div>
                                        <span className="text-sm font-bold text-slate-700 w-10 text-right">{vendor.slaScore}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-slate-600 font-medium font-mono text-xs">{vendor.avgResponse}</td>
                                <td className="p-4 text-red-600 font-bold text-xs">{vendor.penalties}</td>
                                <td className="p-4">
                                    <span className={clsx(
                                        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border",
                                        vendor.contractRisk === 'Low' ? "bg-green-50 text-green-700 border-green-200" :
                                            vendor.contractRisk === 'Medium' ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-red-50 text-red-700 border-red-200"
                                    )}>
                                        {vendor.contractRisk === 'Low' ? <CheckCircle size={10} /> : <AlertOctagon size={10} />}
                                        {vendor.contractRisk}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VendorPerformance;
