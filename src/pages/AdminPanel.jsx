import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import AdminRoute from "../components/AdminRoute";
import {
  getQuizzes,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  getQuiz,
} from "../services/quizService";
import { toast } from "react-toastify";

function QuizForm({ onSaved, initial }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [topic, setTopic] = useState(initial?.topic || "");
  const [difficulty, setDifficulty] = useState(initial?.difficulty || "Easy");
  const [questions, setQuestions] = useState(initial?.questions || []);

  const addQuestion = () =>
    setQuestions((prev) => [
      ...prev,
      { text: "", options: ["", "", "", ""], correctIndexes: [] },
    ]);

  const updateQuestion = (idx, key, value) => {
    setQuestions((qs) =>
      qs.map((q, i) => (i === idx ? { ...q, [key]: value } : q)),
    );
  };

  const updateOption = (qIdx, optIdx, value) => {
    setQuestions((qs) =>
      qs.map((q, i) =>
        i === qIdx
          ? {
              ...q,
              options: q.options.map((o, oi) => (oi === optIdx ? value : o)),
            }
          : q,
      ),
    );
  };

  const toggleCorrect = (qIdx, optIdx) => {
    setQuestions((qs) =>
      qs.map((q, i) => {
        if (i !== qIdx) return q;
        const set = new Set(q.correctIndexes);
        if (set.has(optIdx)) set.delete(optIdx);
        else set.add(optIdx);
        return { ...q, correctIndexes: Array.from(set) };
      }),
    );
  };

  const handleSave = () => {
    const payload = { title, topic, difficulty, questions };
    onSaved(payload);
  };

  return (
    <div className="p-4 border rounded">
      <div className="grid grid-cols-1 gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="border p-2"
        />
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Topic"
          className="border p-2"
        />
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="border p-2"
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
        <div>
          <h4 className="font-semibold">Questions</h4>
          <button onClick={addQuestion} className="btn my-2">
            Add Question
          </button>
          <div className="space-y-4">
            {questions.map((q, qi) => (
              <div key={qi} className="p-2 border rounded">
                <input
                  value={q.text}
                  onChange={(e) => updateQuestion(qi, "text", e.target.value)}
                  placeholder="Question text"
                  className="w-full border p-2 mb-2"
                />
                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, oi) => (
                    <div key={oi} className="flex items-center space-x-2">
                      <input
                        value={opt}
                        onChange={(e) => updateOption(qi, oi, e.target.value)}
                        className="flex-1 border p-2"
                      />
                      <label className="text-sm">
                        <input
                          type="checkbox"
                          checked={q.correctIndexes.includes(oi)}
                          onChange={() => toggleCorrect(qi, oi)}
                        />{" "}
                        Correct
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex space-x-2">
          <button onClick={handleSave} className="btn">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const [quizzes, setQuizzes] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const q = await getQuizzes();
    setQuizzes(q);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    try {
      await createQuiz(payload);
      toast.success("Created");
      load();
    } catch (e) {
      toast.error("Failed");
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      await updateQuiz(id, payload);
      toast.success("Updated");
      setEditing(null);
      load();
    } catch (e) {
      toast.error("Failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this quiz?")) return;
    try {
      await deleteQuiz(id);
      toast.success("Deleted");
      load();
    } catch (e) {
      toast.error("Failed");
    }
  };

  const startEdit = async (id) => {
    const q = await getQuiz(id);
    setEditing(q);
  };

  return (
    <AdminRoute>
      <NavBar />
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Admin Panel</h2>
        <div className="mb-6">
          <h3 className="font-semibold">Create Quiz</h3>
          <QuizForm onSaved={handleCreate} />
        </div>
        <div>
          <h3 className="font-semibold mb-2">Existing Quizzes</h3>
          <ul className="space-y-2">
            {quizzes.map((q) => (
              <li
                key={q.id}
                className="p-3 border rounded flex justify-between"
              >
                <div>
                  <div className="font-semibold">{q.title}</div>
                  <div className="text-sm text-gray-600">
                    {q.topic} • {q.difficulty}
                  </div>
                </div>
                <div className="space-x-2">
                  <button onClick={() => startEdit(q.id)} className="btn">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(q.id)} className="btn">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {editing && (
          <div className="mt-6">
            <h3 className="font-semibold">Edit Quiz</h3>
            <QuizForm
              initial={editing}
              onSaved={(payload) => handleUpdate(editing.id, payload)}
            />
          </div>
        )}
      </div>
    </AdminRoute>
  );
}
