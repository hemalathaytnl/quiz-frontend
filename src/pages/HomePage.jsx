import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import QuizCard from "../components/QuizCard";
import { getQuizzes } from "../services/quizService";
import { getMyAttempts } from "../services/attemptService";
import Spinner from "../components/Spinner";

export default function HomePage() {
  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const q = await getQuizzes();
        setQuizzes(q);
        const a = await getMyAttempts();
        setAttempts(a);
      } catch (err) {
        // ignore here
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      <NavBar />
      <div className="max-w-6xl mx-auto p-6">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Welcome to QuizApp</h1>
          <p className="text-gray-600">Pick a quiz and test your knowledge.</p>
        </header>

        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Available Quizzes</h2>
          {loading ? (
            <Spinner />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {quizzes.map((q) => (
                <QuizCard key={q.id} quiz={q} />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">My Progress</h2>
          {attempts.length === 0 ? (
            <p className="text-gray-600">No attempts yet.</p>
          ) : (
            <ul className="space-y-2">
              {attempts.map((a) => (
                <li
                  key={a.id}
                  className="p-3 border rounded flex justify-between"
                >
                  <div>
                    <div className="font-semibold">{a.quiz?.title || "Quiz"}</div>
                    <div className="text-sm text-gray-600">
                      {new Date(a.attemptedAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="font-semibold">
                    {a.score} / {a.totalQuestions}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
