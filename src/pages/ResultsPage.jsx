import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";

export default function ResultsPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  if (!state)
    return (
      <div>
        <NavBar />
        <div className="p-6">No results available</div>
      </div>
    );

  const { score, total, answers, questions } = state;

  return (
    <div>
      <NavBar />
      <div className="max-w-3xl mx-auto p-6">
        <div className="text-center p-6 bg-white rounded shadow mb-6">
          <h2 className="text-3xl font-bold mb-2">Quiz Completed!</h2>
          <div className="text-5xl font-extrabold text-green-600 my-4">
            {score} / {total}
          </div>
          <p className="text-gray-600 mb-6 font-medium text-lg">
            {score / total >= 0.8 ? "🏆 Great job! You passed with flying colors!" : "👍 Good effort! Try again to improve your score."}
          </p>
          <div className="flex justify-center space-x-4">
            <button onClick={() => navigate("/")} className="btn bg-gray-600 hover:bg-gray-700">
              Back to Home
            </button>
            <button onClick={() => navigate(-1)} className="btn">
              Try Again
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 text-gray-800">Review Questions</h3>
          <ul className="space-y-4">
            {answers.map((a, i) => {
              const q = questions ? questions.find((quest) => quest.id === a.questionId) : null;
              if (!q) {
                return (
                  <li key={i} className="p-4 bg-white border rounded shadow-sm">
                    <div className="text-sm text-gray-500">Question ID: {a.questionId}</div>
                    <div className="text-sm mt-1">
                      Your selection: {Array.isArray(a.selected) ? a.selected.map(idx => idx + 1).join(", ") : a.selected + 1}
                    </div>
                  </li>
                );
              }

              return (
                <li key={i} className="p-5 bg-white border rounded shadow-sm">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-bold text-gray-800 text-lg">
                      {i + 1}. {q.text}
                    </h4>
                    <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600 font-semibold uppercase">
                      {q.questionType === "MULTIPLE" ? "Multiple Choice" : "Single Choice"}
                    </span>
                  </div>

                  <div className="space-y-2 mt-3">
                    {q.options.map((opt, idx) => {
                      const isSelected = a.selected.includes(idx);
                      const isCorrect = q.correctIndexes.includes(idx);

                      let containerClass = "p-3 border rounded-md flex items-center justify-between ";
                      let badge = null;

                      if (isCorrect) {
                        containerClass += "bg-green-50 border-green-300 text-green-900 font-medium";
                        badge = (
                          <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded flex items-center">
                            ✓ Correct Answer
                          </span>
                        );
                      } else if (isSelected && !isCorrect) {
                        containerClass += "bg-red-50 border-red-300 text-red-900";
                        badge = (
                          <span className="text-xs font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded">
                            ✗ Your Answer (Incorrect)
                          </span>
                        );
                      } else {
                        containerClass += "border-gray-200 text-gray-700";
                      }

                      // If selected AND correct, append "Your Answer" label
                      if (isSelected && isCorrect) {
                        badge = (
                          <span className="text-xs font-bold bg-green-200 text-green-800 px-2 py-0.5 rounded">
                            ✓ Your Correct Answer
                          </span>
                        );
                      }

                      return (
                        <div key={idx} className={containerClass}>
                          <span className="flex items-center space-x-2">
                            <span className="font-semibold text-sm text-gray-500 mr-1">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            <span>{opt}</span>
                          </span>
                          {badge}
                        </div>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
