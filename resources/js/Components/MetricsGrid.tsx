import React from 'react';
import MetricCard from './MetricCard';

interface Metric {
    value: number;
    percentage: number;
    trend: 'up' | 'down';
}

interface MetricsGridProps {
    metrics: {
        total_exams: Metric;
        today_exams: Metric;
        pending_exams: Metric;
        completed_exams: Metric;
    };
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
    const metricConfigs = [
        {
            key: 'total_exams' as const,
            title: 'Total de Exames',
            color: 'blue' as const,
            period: 'este mês',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            )
        },
        {
            key: 'today_exams' as const,
            title: 'Exames Hoje',
            color: 'green' as const,
            period: 'vs ontem',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            key: 'pending_exams' as const,
            title: 'Pendentes',
            color: 'yellow' as const,
            period: 'este mês',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            key: 'completed_exams' as const,
            title: 'Concluídos',
            color: 'green' as const,
            period: 'este mês',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metricConfigs.map((config) => (
                <MetricCard
                    key={config.key}
                    title={config.title}
                    metric={metrics[config.key]}
                    icon={config.icon}
                    color={config.color}
                    period={config.period}
                />
            ))}
        </div>
    );
}