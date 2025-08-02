import React from 'react';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';

export default function CompanyDashboard({ auth }: PageProps) {
    return (
        <>
            <Head title="CompanyDashboard" />
            <div>
                <h1>CompanyDashboard Page</h1>
                <p>Empresa logada: {auth.user.name}</p>
            </div>

            <form method="post" action="/logout">
                <button type="submit" className="btn btn-danger">
                    Logout
                </button>
            </form>
        </>
    );
}