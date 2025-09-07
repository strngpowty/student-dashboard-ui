import { useEffect, useState } from "react";
import axios from "axios";

// Skeleton loader
const Skeleton = ({ className }) => (
  <div className={`bg-gray-300 animate-pulse rounded ${className}`}></div>
);

const Statistics = () => {
  const [exams, setExams] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newNote, setNewNote] = useState("");
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [examsRes, notesRes] = await Promise.all([
          axios.get(
            `${import.meta.env.VITE_API_BASE_URL}/dashboard/practice_exams`,
            {
              withCredentials: true,
            }
          ),
          axios.get(`${import.meta.env.VITE_API_BASE_URL}/dashboard/notes`, {
            withCredentials: true,
          }),
        ]);

        setExams(examsRes.data);
        setNotes(notesRes.data);
      } catch (err) {
        console.error("Failed to fetch statistics:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddNote = async () => {
    if (!newNote.trim()) return;
    setPosting(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/dashboard/notes`,
        { note: newNote },
        { withCredentials: true }
      );

      setNotes((prev) => [...prev, res.data]);
      setNewNote("");
    } catch (err) {
      console.error("Failed to add note:", err);
    } finally {
      setPosting(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <Skeleton className="h-6 w-32 mb-4" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Skeleton className="h-8 w-24 mb-2" />
            <Skeleton className="h-12 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-1" />
            <Skeleton className="h-4 w-5/6 mb-1" />
            <Skeleton className="h-4 w-2/3 mb-1" />
          </div>
          <div>
            <Skeleton className="h-8 w-24 mb-2" />
            <Skeleton className="h-4 w-full mb-3" />
            <Skeleton className="h-32 w-full rounded" />
          </div>
        </div>
      </div>
    );
  }

  const completedExams = exams.filter((exam) => exam.status === "completed");
  const examsCount = completedExams.length;
  const examsByType = completedExams.reduce((acc, exam) => {
    const type = exam.exam_name.split(" ")[0];
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-md font-medium text-gray-700 mb-2">
            Tests Completed
          </h4>
          <div className="text-3xl font-bold text-blue-600">{examsCount}</div>
          <div className="mt-3 space-y-1">
            {Object.entries(examsByType).map(([type, count]) => (
              <p key={type} className="text-sm text-gray-600">
                {type}: {count} test{count > 1 ? "s" : ""}
              </p>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-md font-medium text-gray-700 mb-2">
            Student Notes
          </h4>
          <div className="bg-gray-100 rounded-lg p-4 h-48 overflow-y-auto mb-3 scrollbar-custom">
            {notes.length ? (
              notes.map((note) => (
                <p key={note.id} className="text-sm text-gray-700 mb-1">
                  {note.note}
                </p>
              ))
            ) : (
              <p className="text-gray-500 text-sm">
                No notes yet. Add one below.
              </p>
            )}
          </div>

          <div className="flex space-x-2">
  <input
    type="text"
    className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    placeholder="Add a note..."
    value={newNote}
    onChange={(e) => setNewNote(e.target.value)}
    disabled={posting}
  />
  <button
    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md whitespace-nowrap"
    onClick={handleAddNote}
    disabled={posting}
    style={{ flexShrink: 0 }} // Prevents the button from shrinking
  >
    {posting ? "Add" : "Add"}
  </button>
</div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
