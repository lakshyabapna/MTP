import React from 'react';
import { CROSSINGS_DATA } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { clsx } from 'clsx';
import { Search, TrainFront } from 'lucide-react';

const Crossings = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold mb-1">Level Crossings</h2>
                    <p className="text-muted">Manage all registered assets and monitor health status.</p>
                </div>
                <div className="relative">
                    <Search size={16} className="absolute left-3 top-3 text-muted" />
                    <input
                        type="text"
                        placeholder="Search crossings..."
                        className="pl-9 pr-4 py-2 border rounded-lg w-64 focus:outline-none focus:border-blue-500"
                        style={{ paddingLeft: '2.5rem' }}
                    />
                </div>
            </div>

            <div className="card p-0 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 text-slate-500 border-b">
                        <tr>
                            <th className="p-4 font-medium">ID</th>
                            <th className="p-4 font-medium">Location</th>
                            <th className="p-4 font-medium">Type</th>
                            <th className="p-4 font-medium">Risk Score</th>
                            <th className="p-4 font-medium">Health Status</th>
                            <th className="p-4 font-medium">Vendor</th>
                            <th className="p-4 font-medium">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {CROSSINGS_DATA.map((crossing) => (
                            <tr key={crossing.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => navigate(`/crossings/${crossing.id}`)}>
                                <td className="p-4 font-mono text-sm font-medium">{crossing.id}</td>
                                <td className="p-4 font-medium">{crossing.location}</td>
                                <td className="p-4 text-muted">{crossing.type}</td>
                                <td className="p-4">
                                    <div className={clsx(
                                        "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs",
                                        crossing.riskScore > 75 ? "bg-red-100 text-red-600" :
                                            crossing.riskScore > 40 ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"
                                    )}>
                                        {crossing.riskScore}
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className={clsx(
                                        "badge",
                                        crossing.status === 'Critical' ? "badge-danger" :
                                            crossing.status === 'Operational' ? "badge-success" : "badge-warning"
                                    )}>
                                        {crossing.status}
                                    </span>
                                </td>
                                <td className="p-4 text-sm text-muted">{crossing.vendor}</td>
                                <td className="p-4">
                                    <button className="text-blue-600 font-medium hover:underline text-sm" onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(`/crossings/${crossing.id}`);
                                    }}>Manage</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Crossings;
