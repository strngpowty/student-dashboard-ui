import { useEffect, useState } from "react";
import axios from "axios";

// Skeleton loader
const Skeleton = ({ className }) => (
  <div className={`bg-gray-300 animate-pulse rounded ${className}`}></div>
);

const TestScores = () => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/dashboard/scores`,
          { withCredentials: true }
        );
        setScores(res.data);
      } catch (err) {
        console.error("Failed to fetch scores:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, []);

  // Find highest score
  const highest = scores.reduce(
    (max, item) => (item.highest_score > max.highest_score ? item : max),
    { highest_score: 0 }
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Test Scores</h3>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-12 w-24 mb-1" />
            <Skeleton className="h-4 w-3/4 mb-1" />
          </div>
          <div>
            <Skeleton className="h-6 w-32 mb-2" />
            <Skeleton className="h-10 w-20 mb-3" />
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-4 w-5/6 mb-1" />
            <Skeleton className="h-10 w-full rounded mt-3" />
          </div>
        </div>
      ) : scores.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-md font-medium text-gray-700 mb-2">Highest Score</h4>
            <div className="text-3xl font-bold text-blue-600">{highest.highest_score}</div>
            <p className="text-sm text-gray-600 mt-1">{highest.exam_type}</p>
          </div>
          <div>
            <h4 className="text-md font-medium text-gray-700 mb-2">Recent Scores</h4>
            <div className="text-2xl font-bold text-gray-800">{scores[scores.length - 1].last_score}</div>
            <div className="mt-3 space-y-2">
              {scores.map((score) => (
                <div key={score.id} className="flex justify-between">
                  <span className="text-sm text-gray-700">{score.exam_type}</span>
                  <span className="text-sm text-gray-600">
                    {new Date(score.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
            <button className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm w-full">
              View All Scores
            </button>
          </div>
        </div>
      ) : (
        <p>No test scores available.</p>
      )}
    </div>
  );
};

export default TestScores;
