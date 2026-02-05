import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CROSSINGS_DATA } from '../data/mockData';
import { ArrowLeft, Video, ShieldCheck, Activity, PenTool, AlertTriangle, ChevronDown, ChevronUp, History, Train, Car } from 'lucide-react';
import { clsx } from 'clsx';

const CrossingDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const crossing = CROSSINGS_DATA.find(c => c.id === id) || CROSSINGS_DATA[0];
    const [showRiskDrawer, setShowRiskDrawer] = useState(false);

    const SystemStatus = ({ label, status, icon: Icon }) => (
        <div className="card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-slate-100">
                    <Icon size={20} className="text-slate-600" />
                </div>
                <div>
                    <h4 className="font-medium text-sm">{label}</h4>
                    <p className="text-xs text-muted">Last check: 2 mins ago</p>
                </div>
            </div>
            <span className={clsx(
                "badge",
                status === 'Active' ? 'badge-success' :
                    status === 'Malfunction' ? 'badge-danger' : 'badge-warning'
            )}>
                {status}
            </span>
        </div>
    );

    return (
        <div className="flex flex-col gap-6 relative">
            {/* Header */}
            <div className="flex items-center gap-4 mb-2">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h2 className="text-2xl font-bold">{crossing.location}</h2>
                    <div className="flex items-center gap-2 text-muted text-sm">
                        <span>ID: {crossing.id}</span>
                        <span>•</span>
                        <span>{crossing.type} Crossing</span>
                        <span>•</span>
                        <span>Vendor: {crossing.vendor}</span>
                    </div>
                </div>
                <div className="ml-auto flex items-center gap-4">
                    <div className="text-sm font-medium">Risk Trend: <span className={clsx("uppercase", crossing.riskTrend === 'worsening' ? "text-red-600" : "text-green-600")}>{crossing.riskTrend}</span> {crossing.riskTrend === 'worsening' ? '↗' : '↘'}</div>
                    <span className={clsx(
                        "px-3 py-1 rounded text-sm font-bold border",
                        crossing.status === 'Critical' ? "bg-red-50 text-red-600 border-red-200" :
                            crossing.status === 'Warning' ? "bg-amber-50 text-amber-600 border-amber-200" :
                                "bg-green-50 text-green-600 border-green-200"
                    )}>
                        Status: {crossing.status}
                    </span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                {/* Main Info */}
                <div className="flex flex-col gap-6">
                    {/* Systems Grid */}
                    <div>
                        <h3 className="text-lg font-semibold mb-3">System Health</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                            <SystemStatus label="Automated Gates" status={crossing.systems.gates} icon={ShieldCheck} />
                            <SystemStatus label="LiDAR Sensors" status={crossing.systems.sensors} icon={Activity} />
                            <SystemStatus label="CCTV Surveillance" status={crossing.systems.cameras} icon={Video} />
                            <SystemStatus label="Power Backup" status="Active" icon={Activity} />
                        </div>
                    </div>

                    {/* Maintenance History */}
                    <div className="card">
                        <h3 className="text-lg font-semibold mb-3">Maintenance Log</h3>
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500">
                                <tr>
                                    <th className="p-3">Date</th>
                                    <th className="p-3">Type</th>
                                    <th className="p-3">Technician</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b">
                                    <td className="p-3">{crossing.lastMaintenance}</td>
                                    <td className="p-3">Routine Inspection</td>
                                    <td className="p-3">Amit S.</td>
                                    <td className="p-3"><span className="badge badge-success">Completed</span></td>
                                </tr>
                                <tr className="border-b">
                                    <td className="p-3">2023-11-05</td>
                                    <td className="p-3">Sensor Calibration</td>
                                    <td className="p-3">Rahul V.</td>
                                    <td className="p-3"><span className="badge badge-success">Completed</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="flex flex-col gap-6">
                    {/* Risk Score */}
                    <div className="card text-center p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 border-transparent hover:border-blue-100" onClick={() => setShowRiskDrawer(!showRiskDrawer)}>
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-muted font-medium uppercase text-sm">Risk Score</h3>
                            <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">{showRiskDrawer ? 'Hide Details' : 'View Breakdown'}</span>
                        </div>

                        <div className="relative inline-flex items-center justify-center">
                            <svg className="w-32 h-32">
                                <circle cx="64" cy="64" r="56" fill="transparent" stroke="#E2E8F0" strokeWidth="12" />
                                <circle cx="64" cy="64" r="56" fill="transparent" stroke={crossing.riskScore > 50 ? "#EF4444" : "#10B981"} strokeWidth="12" strokeDasharray="351" strokeDashoffset={351 - (351 * crossing.riskScore) / 100} transform="rotate(-90 64 64)" strokeLinecap="round" />
                            </svg>
                            <div className="absolute text-3xl font-bold">{crossing.riskScore}</div>
                        </div>
                        <p className="mt-4 text-sm text-muted">
                            {crossing.riskScore > 50 ? "High probability of accident due to open gate incidents." : "Low risk. Systems functioning normally."}
                        </p>

                        {/* Risk Breakdown Inline (Drawer Simulation) */}
                        {showRiskDrawer && (
                            <div className="mt-6 text-left border-t pt-4 animate-fade-in-down">
                                <h4 className="font-semibold text-sm mb-3">Risk Factors Analysis</h4>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                                        <span className="flex items-center gap-2 text-slate-600"><Car size={16} /> Traffic Density</span>
                                        <span className="font-medium text-red-600">{crossing.riskBreakdown.trafficDensity}</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                                        <span className="flex items-center gap-2 text-slate-600"><Train size={16} /> Train Freq.</span>
                                        <span className="font-medium">{crossing.riskBreakdown.trainFrequency}</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                                        <span className="flex items-center gap-2 text-slate-600"><History size={16} /> Incidents</span>
                                        <span className="font-medium">{crossing.riskBreakdown.incidentHistory}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="card">
                        <h3 className="text-lg font-semibold mb-3">Actions</h3>
                        <div className="flex flex-col gap-2">
                            <button className="p-2 border rounded flex items-center gap-2 hover:bg-slate-50 text-blue-600">
                                <PenTool size={16} /> Schedule Maintenance
                            </button>
                            <button className="p-2 border rounded flex items-center gap-2 hover:bg-slate-50 text-amber-600">
                                <AlertTriangle size={16} /> Report Issue
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CrossingDetail;
