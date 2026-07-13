const PlaceholderPage = ({ title }) => (
    <main className="flex min-h-[calc(100vh-76px)] items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl rounded-2xl bg-white p-10 text-center shadow-sm">
            <h1 className="text-3xl font-semibold text-[#095F6D]">{title}</h1>
            <p className="mt-3 text-gray-600">Bu səhifə hazırlanır.</p>
        </div>
    </main>
);

export const TeachersPage = () => <PlaceholderPage title="Müəllimlər" />;
export const ServicesPage = () => <PlaceholderPage title="Xidmətlər" />;
export const LessonSamplesPage = () => <PlaceholderPage title="Dərs nümunələri" />;
export const LessonExplanationsPage = () => <PlaceholderPage title="Dərs izahları" />;
export const LessonSchedulePage = () => <PlaceholderPage title="Dərs cədvəli" />;
export const EntertainmentPage = () => <PlaceholderPage title="Əyləncə" />;
export const QuizzesPage = () => <PlaceholderPage title="Quizlər" />;
