import Exams from "./Exams";
import PracticeExams from "./PracticeExams";
import CompletedExams from "./CompletedExams";

const MyExams = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <Exams />
          <PracticeExams />
          <CompletedExams />
        </div>
      </div>
    </div>
  );
};

export default MyExams;
