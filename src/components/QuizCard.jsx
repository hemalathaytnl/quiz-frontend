import React from "react";
import { Link } from "react-router-dom";

export default function QuizCard({ quiz }) {
  return (
    <div className="border rounded p-4 shadow-sm flex flex-col justify-between">
      <div>
        <h3 className="font-semibold text-lg">{quiz.title}</h3>
        <p className="text-sm text-gray-600">
          {quiz.topic} • {quiz.questionCount || 0} questions
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="px-2 py-1 bg-gray-100 rounded text-sm">
          {quiz.difficulty || "Easy"}
        </span>
        <Link to={`/quiz/${quiz.id}`} className="btn">
          Start
        </Link>
      </div>
    </div>
  );
}
