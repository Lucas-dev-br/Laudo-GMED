import { PageProps } from '@inertiajs/inertia';
import FileSends from './FileSends';
import MainLayout from '../../Components/Layout/MainLayout';

interface Props extends PageProps {
    company: Company,
    returnFiles: FileData[];
    folders: string[];
}

const ExamStatus: React.FC<Props> = ({ company, returnFiles, folders, companySlug}) => {
    return (
        <MainLayout>
            <FileSends
                company={company}
                returnFiles={returnFiles}
                folders={folders}
            />
        </MainLayout>
    );
};

export default ExamStatus;
