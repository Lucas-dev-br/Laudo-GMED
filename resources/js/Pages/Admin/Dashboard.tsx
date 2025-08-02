import React from 'react';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';

export default function AdminDashboard({}: PageProps) {
    return (
        <>
            <Head title="AdminDashboard" />
            <div>
                <h1>AdminDashboard Page</h1>
            </div>
        </>
    );
}