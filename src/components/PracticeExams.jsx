import { useEffect, useState } from "react";
import axios from "axios";

// Skeleton loader
const Skeleton = ({ className }) => (
  <div className={`bg-gray-300 animate-pulse rounded ${className}`}></div>
);

const PracticeExams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/dashboard/practice_exams`,
          { withCredentials: true }
        );
        setExams(res.data);
      } catch (err) {
        console.error("Failed to fetch practice exams:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Practice Exams</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded-md text-sm">
          Test Preview
        </button>
        <button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded-md text-sm">
          Full-length Test
        </button>
        <button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded-md text-sm">
          Recent Practice Tests
        </button>
        <button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded-md text-sm">
          SAT Math Practice
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : exams.length ? (
        <div className="space-y-3">
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <span className="text-gray-700">{exam.exam_name}</span>
              <span className="text-sm text-gray-600">
                {exam.status === "completed" && exam.taken_at
                  ? `Completed: ${new Date(exam.taken_at).toLocaleDateString()}`
                  : "New"}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p>No practice exams found.</p>
      )}
    </div>
  );
};

export default PracticeExams;
