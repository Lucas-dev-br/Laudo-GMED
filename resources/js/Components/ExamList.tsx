export default function ExamList({ title, exams, emptyMessage, showUrgentIndicator = false }: any) {
    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'completed':
                return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
            case 'processing':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {title}
                </h3>
                {showUrgentIndicator && (
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                )}
            </div>
            
            <div className="space-y-4">
                {exams.length > 0 ? (
                    exams.map((exam: any) => (
                        <div 
                            key={exam.id} 
                            className={`border-b border-gray-100 dark:border-gray-700 pb-4 last:border-b-0 ${
                                showUrgentIndicator ? 'border-l-4 border-red-500 pl-4 py-2' : ''
                            }`}
                        >
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                        {exam.patient_name}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        {exam.exam_description}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                        Enviado por: {exam.user.name}
                                    </p>
                                </div>
                                <div className="flex flex-col items-end space-y-2">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(exam.status)}`}>
                                        {exam.status}
                                    </span>
                                    <span className={`text-xs ${
                                        showUrgentIndicator 
                                            ? 'text-red-600 dark:text-red-400 font-medium' 
                                            : 'text-gray-500 dark:text-gray-400'
                                    }`}>
                                        {formatDate(exam.created_at)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8">
                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {emptyMessage}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}