import React from 'react';
import { INCIDENTS_DATA } from '../data/mockData';
import { AlertOctagon, CheckCircle, Search, BookOpen, GitMerge, Shield, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';

const IncidentReview = () => {
    return (
        <div className="flex flex-col gap-6 fade-in w-full">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold mb-1 text-slate-800">Incident Post-Mortem & Learning</h2>
                    <p className="text-muted text-sm">Blameless reviews to improve system resilience.</p>
                </div>
                <button className="btn btn-primary bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700 transition-colors">
                    Draft New Review
                </button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card p-6 flex items-center gap-4 border-l-4 border-l-blue-500 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><BookOpen size={80} /></div>
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-full z-10"><BookOpen size={24} /></div>
                    <div className="z-10">
                        <div className="text-3xl font-bold text-slate-800">12</div>
                        <div className="text-sm text-slate-500 font-medium">Learnings Documented</div>
                    </div>
                </div>
                <div className="card p-6 flex items-center gap-4 border-l-4 border-l-green-500 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><Shield size={80} /></div>
                    <div className="p-3 bg-green-50 text-green-600 rounded-full z-10"><Shield size={24} /></div>
                    <div className="z-10">
                        <div className="text-3xl font-bold text-slate-800">8</div>
                        <div className="text-sm text-slate-500 font-medium">Preventive Rules Added</div>
                    </div>
                </div>
                <div className="card p-6 flex items-center gap-4 border-l-4 border-l-amber-500 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:scale-110 transition-transform"><GitMerge size={80} /></div>
                    <div className="p-3 bg-amber-50 text-amber-600 rounded-full z-10"><GitMerge size={24} /></div>
                    <div className="z-10">
                        <div className="text-3xl font-bold text-slate-800">4</div>
                        <div className="text-sm text-slate-500 font-medium">Process Improvements</div>
                    </div>
                </div>
            </div>

            <div className="card p-0 overflow-hidden">
                <div className="p-4 border-b bg-slate-50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-700">Recent Critical Incidents</h3>
                    <button className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
                        View Archive <ArrowRight size={14} />
                    </button>
                </div>
                <div className="divide-y">
                    {INCIDENTS_DATA.map(incident => (
                        <div key={incident.id} className="p-6 hover:bg-slate-50 transition-colors group">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={clsx("px-2.5 py-0.5 rounded-md text-xs font-bold ring-1 ring-inset",
                                            incident.severity === 'Critical' ? "bg-red-50 text-red-700 ring-red-600/20" : "bg-orange-50 text-orange-700 ring-orange-600/20")}>
                                            {incident.severity}
                                        </span>
                                        <h4 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{incident.title}</h4>
                                    </div>
                                    <div className="text-sm text-muted font-medium">ID: {incident.id} • Occurred: {incident.date}</div>
                                </div>
                                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-bold border border-green-200">
                                    <CheckCircle size={14} /> {incident.status}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                                <div className="bg-red-50/50 p-4 rounded-lg border border-red-100 hover:border-red-200 transition-colors">
                                    <h5 className="font-bold text-red-900 mb-2 flex items-center gap-2"><AlertOctagon size={16} /> Root Cause</h5>
                                    <p className="text-slate-700 leading-relaxed">{incident.rootCause}</p>
                                </div>
                                <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 hover:border-blue-200 transition-colors">
                                    <h5 className="font-bold text-blue-900 mb-2 flex items-center gap-2"><GitMerge size={16} /> Corrective Action</h5>
                                    <p className="text-slate-700 leading-relaxed">{incident.correctiveAction}</p>
                                </div>
                                <div className="bg-green-50/50 p-4 rounded-lg border border-green-100 hover:border-green-200 transition-colors">
                                    <h5 className="font-bold text-green-900 mb-2 flex items-center gap-2"><Shield size={16} /> System Learning</h5>
                                    <p className="text-slate-700 leading-relaxed">{incident.preventiveMeasure}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IncidentReview;
