import React from 'react';

interface DashboardHeaderProps {
    companyName?: string;
}

export default function DashboardHeader({ companyName }: DashboardHeaderProps) {
    return (
        <div className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        {companyName}
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                        Sistema Online
                    </span>
                </div>
            </div>
        </div>
    );
}