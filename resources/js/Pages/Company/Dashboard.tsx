import React from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '../../Components/Layout/MainLayout';
import DashboardHeader from '../../Components/DashboardHeader';
import MetricsGrid from '../../Components/metricsGrid';
import ExamList from '../../Components/ExamList';

export default function CompanyDashboard({ 
    company, 
    metrics, 
    recentExams, 
    urgentExams 
}: any) {
    return (
        <MainLayout>
            <Head title={`Dashboard - ${company.name}`} />
            
            <div className="space-y-6">
                <DashboardHeader companyName={company.name} />
                <MetricsGrid metrics={metrics} />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <ExamList
                        title="Exames Recentes"
                        exams={recentExams}
                        emptyMessage="Nenhum exame recente"
                    />
                    <ExamList
                        title="Exames Urgentes"
                        exams={urgentExams}
                        emptyMessage="Nenhum exame urgente pendente"
                        showUrgentIndicator={true}
                    />
                </div>
            </div>
        </MainLayout>
    );
}