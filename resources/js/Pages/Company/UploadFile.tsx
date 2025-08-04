import React from 'react';
import { usePage } from '@inertiajs/react';
import PostForm from './PostForm';
import MainLayout from '../../Components/Layout/MainLayout';
import FileSends from './FileSends';

export default function Index() {
    const { props } = usePage<{
        returnFiles: any[];
        auth_user: { id: number };
        company: { id: number; name: string };
        flash: {
            success?: string;
            error?: string;
            uploaded_file_path?: string;
        };
    }>();


    return (
        <MainLayout>

            <div>
                {props.flash.success && (
                    <div style={{ color: 'green' }}>
                        {props.flash.success}
                    </div>
                )}

                {props.flash.error && (
                    <div style={{ color: 'red' }}>
                        {props.flash.error}
                    </div>
                )}

            </div>

            <PostForm companyId={props.company.id} userId={props.auth_user.id} />
            <FileSends returnFiles={props.returnFiles} />
           
        </MainLayout >
    );
}
