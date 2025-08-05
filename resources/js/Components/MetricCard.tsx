import React from 'react';

interface MetricCardProps {
    title: string;
    metric: {
        value: number;
        percentage: number;
        trend: 'up' | 'down';
    };
    icon: React.ReactNode;
    color: 'blue' | 'green' | 'yellow' | 'red';
    period: string;
}

export default function MetricCard({ title, metric, icon, color, period }: MetricCardProps) {
    const colorClasses = {
        blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
        green: 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400',
        yellow: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400',
        red: 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400',
    };

    const getTrendColor = () => {
        if (metric.trend === 'up') {
            return metric.percentage > 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400';
        } else {
            return metric.percentage < 0 ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400';
        }
    };

    const getTrendIcon = () => {
        if (metric.percentage === 0) {
            return (
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
                </svg>
            );
        }
        
        if (metric.trend === 'up') {
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 14l3-3m0 0l3 3m-3-3v9" />
                </svg>
            );
        } else {
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 10l-3 3m0 0l-3-3m3 3V1" />
                </svg>
            );
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                        {metric.value.toLocaleString('pt-BR')}
                    </p>
                    <div className="flex items-center mt-2">
                        <div className={`flex items-center ${getTrendColor()}`}>
                            {getTrendIcon()}
                            <span className="text-xs font-medium ml-1">
                                {Math.abs(metric.percentage)}%
                            </span>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                            {period}
                        </span>
                    </div>
                </div>
                <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
                    {icon}
                </div>
            </div>
        </div>
    );
}