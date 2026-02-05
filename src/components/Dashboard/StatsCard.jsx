import React from 'react';
import { clsx } from 'clsx';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MockSparkline = ({ color }) => {
    // Simple visual flair to simulate a chart
    const bars = [40, 60, 45, 70, 50, 80, 60];
    return (
        <div className="flex items-end gap-1 h-8 mt-2 opacity-50">
            {bars.map((h, i) => (
                <div
                    key={i}
                    className={clsx("w-1 rounded-t-sm",
                        color === 'blue' && "bg-blue-500",
                        color === 'teal' && "bg-teal-500",
                        color === 'amber' && "bg-amber-500",
                        color === 'red' && "bg-red-500"
                    )}
                    style={{ height: `${h}%` }}
                ></div>
            ))}
        </div>
    );
};

const StatsCard = ({ title, value, icon: Icon, trend, trendValue, color = 'blue' }) => {
    return (
        <div className="card flex flex-col justify-between h-full bg-white relative overflow-hidden group hover:-translate-y-1 transition-transform duration-200">
            {/* Background decoration */}
            <div className={clsx(
                "absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform duration-500",
                color === 'blue' && "text-blue-600",
                color === 'teal' && "text-teal-600",
                color === 'amber' && "text-amber-600",
                color === 'red' && "text-red-600"
            )}>
                {Icon && <Icon size={120} />}
            </div>

            <div className="relative z-10 flex justify-between items-start mb-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className={clsx(
                            "w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm",
                            color === 'blue' && "bg-blue-500",
                            color === 'teal' && "bg-teal-500",
                            color === 'amber' && "bg-amber-500",
                            color === 'red' && "bg-red-500"
                        )}>
                            {Icon && <Icon size={16} />}
                        </div>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{title}</p>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                </div>
            </div>

            <div className="relative z-10 flex items-end justify-between mt-2">
                {trend ? (
                    <div className={clsx(
                        "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
                        trend === 'up' && color !== 'green' ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
                        // Logic assumption: standard "up is good" unless it's risk/cost
                    )}>
                        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        <span>{trendValue}</span>
                    </div>
                ) : (
                    <div className="text-xs text-muted">Stable</div>
                )}

                <MockSparkline color={color} />
            </div>
        </div>
    );
};

export default StatsCard;
