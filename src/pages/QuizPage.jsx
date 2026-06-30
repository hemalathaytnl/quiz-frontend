import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { getQuiz } from "../services/quizService";
import ProgressBar from "../components/ProgressBar";
import { submitAttempt } from "../services/attemptService";
import Spinner from "../components/Spinner";
import { toast } from "react-toastify";

export default function QuizPage() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const q = await getQuiz(id);
        setQuiz(q);
      } catch (err) {
        toast.error("Failed to load quiz");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading)
    return (
      <div>
        <NavBar />
        <div className="p-6">
          <Spinner />
        </div>
      </div>
    );
  if (!quiz)
    return (
      <div>
        <NavBar />
        <div className="p-6">Quiz not found</div>
      </div>
    );

  const q = quiz.questions[current];

  const handleSelect = (idx) => {
    if (feedback) return;
    if (q.questionType === "MULTIPLE") {
      setSelected((prev) =>
        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
      );
    } else {
      setSelected([idx]);
      const correct = q.correctIndexes.includes(idx);
      setFeedback({ correct, correctIndexes: q.correctIndexes || [] });
      setAnswers((prev) => [...prev, { questionId: q.id, selected: [idx] }]);
    }
  };

  const handleSubmit = () => {
    if (selected.length === 0) return toast.info("Select an option");
    let correct = false;
    if (q.questionType === "MULTIPLE") {
      correct =
        q.correctIndexes.length === selected.length &&
        q.correctIndexes.every((idx) => selected.includes(idx));
    } else {
      correct = selected.length === 1 && q.correctIndexes.includes(selected[0]);
    }
    setFeedback({ correct, correctIndexes: q.correctIndexes || [] });
    setAnswers((prev) => [...prev, { questionId: q.id, selected }]);
  };

  const handleNext = async () => {
    if (current + 1 < quiz.questions.length) {
      setCurrent(current + 1);
      setSelected([]);
      setFeedback(null);
    } else {
      // submit
      try {
        const submissionAnswers = answers.map((ans) => {
          const question = quiz.questions.find((quest) => quest.id === ans.questionId);
          const selectedOptionIds = ans.selected.map((selIdx) => question.rawOptions[selIdx].id);
          return {
            questionId: ans.questionId,
            selectedOptionIds: selectedOptionIds,
          };
        });
        const payload = { quizId: quiz.id, answers: submissionAnswers };
        const res = await submitAttempt(payload);
        // navigate to results with data
        navigate("/results", {
          state: {
            score: res.score,
            total: quiz.questions.length,
            answers: [...answers],
            questions: quiz.questions,
          },
        });
      } catch (err) {
        toast.error("Failed to submit attempt");
      }
    }
  };

  return (
    <div>
      <NavBar />
      <div className="max-w-3xl mx-auto p-6">
        <div className="mb-4">
          <ProgressBar current={current + 1} total={quiz.questions.length} />
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            Question {current + 1} of {quiz.questions.length}
          </div>
        </div>

        <div className="p-4 border rounded">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg">{q.text}</h3>
            <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600 font-medium">
              {q.questionType === "MULTIPLE" ? "Multiple Answers" : "Single Answer"}
            </span>
          </div>
          <div className="grid gap-3 mt-4">
            {q.options.map((opt, idx) => {
              const isSelected = selected.includes(idx);
              let classes = `p-3 border rounded flex items-center space-x-3 transition-colors duration-200 ${feedback ? "cursor-not-allowed opacity-80" : "cursor-pointer"}`;
              if (feedback) {
                const correct = q.correctIndexes.includes(idx);
                if (correct) classes += " bg-green-100 border-green-400 text-green-800 font-medium";
                else if (isSelected && !correct)
                  classes += " bg-red-100 border-red-400 text-red-800";
                else
                  classes += " bg-gray-50 border-gray-200 text-gray-400";
              } else if (isSelected) {
                classes += " bg-blue-600 text-white border-blue-600 shadow-sm";
              } else {
                classes += " bg-white text-gray-700 border-gray-200 hover:bg-gray-50";
              }
              return (
                <div
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={classes}
                >
                  <input
                    type={q.questionType === "MULTIPLE" ? "checkbox" : "radio"}
                    checked={isSelected}
                    disabled={!!feedback}
                    readOnly
                    className="accent-blue-600"
                  />
                  <span>{opt}</span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-4">
            {feedback ? (
              <button onClick={handleNext} className="btn">
                {current + 1 < quiz.questions.length
                  ? "Next Question"
                  : "Finish"}
              </button>
            ) : q.questionType === "MULTIPLE" ? (
              <button onClick={handleSubmit} className="btn">
                Submit
              </button>
            ) : (
              <button disabled className="btn bg-gray-200 text-gray-400 cursor-not-allowed opacity-50">
                Select an answer
              </button>
            )}
            <div className="text-sm text-gray-600">
              Difficulty: {quiz.difficulty}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
