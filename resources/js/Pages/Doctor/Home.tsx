import React, { useState } from 'react';
import MainLayout from '../../Components/Layout/MainLayout';

const Home: React.FC = () => {

    return (
        <MainLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Exames Laudados
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Visualize e baixe os laudos dos exames concluídos
                </p>
            </div>
        </MainLayout>
    );
};

export default Home; 