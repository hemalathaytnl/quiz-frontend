import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import {
  getLeaderboard,
  getLeaderboardByQuiz,
} from "../services/leaderboardService";
import { getQuizzes } from "../services/quizService";

export default function LeaderboardPage() {
  const [entries, setEntries] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const load = async () => {
      const q = await getQuizzes();
      setQuizzes(q);
      const l = await getLeaderboard();
      setEntries(l);
    };
    load();
  }, []);

  const handleFilter = async (quizId) => {
    setFilter(quizId);
    if (!quizId) {
      const l = await getLeaderboard();
      setEntries(l);
    } else {
      const l = await getLeaderboardByQuiz(quizId);
      setEntries(l);
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Leaderboard</h2>
        <div className="mb-4 flex items-center space-x-4">
          <select
            value={filter}
            onChange={(e) => handleFilter(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">All quizzes</option>
            {quizzes.map((q) => (
              <option key={q.id} value={q.id}>
                {q.title}
              </option>
            ))}
          </select>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left border-b">
              <th className="p-2">Rank</th>
              <th className="p-2">User</th>
              <th className="p-2">Score</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e, i) => (
              <tr key={i} className="border-b">
                <td className="p-2">{i + 1}</td>
                <td className="p-2">{e.username}</td>
                <td className="p-2">{e.score}</td>
                <td className="p-2">{new Date(e.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
