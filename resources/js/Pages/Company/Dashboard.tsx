import React from 'react';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import MainLayout from '../../Components/Layout/MainLayout';

export default function CompanyDashboard({ auth }: PageProps) {
    return (
        <MainLayout>
            <Head title="CompanyDashboard" />
        </MainLayout>
    );
}