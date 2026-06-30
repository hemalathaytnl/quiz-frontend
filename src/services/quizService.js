import api from "./api";

const mapToBackend = (payload) => ({
  id: payload.id || null,
  title: payload.title,
  topic: payload.topic,
  difficulty: payload.difficulty,
  questions: payload.questions
    ? payload.questions.map((q) => ({
        id: q.id || null,
        questionText: q.text,
        questionType: q.correctIndexes && q.correctIndexes.length > 1 ? "MULTIPLE" : "SINGLE",
        options: q.options
          ? q.options.map((optText, idx) => {
              const rawOpt = q.rawOptions ? q.rawOptions[idx] : null;
              return {
                id: rawOpt ? rawOpt.id : null,
                optionText: optText,
                correct: q.correctIndexes ? q.correctIndexes.includes(idx) : false,
              };
            })
          : [],
      }))
    : [],
});

export const getQuizzes = () => api.get("/quizzes").then((r) => r.data);

export const getQuiz = (id) =>
  api.get(`/quizzes/${id}`).then((r) => {
    const quiz = r.data;
    if (quiz && quiz.questions) {
      quiz.questions = quiz.questions.map((q) => ({
        id: q.id,
        text: q.questionText,
        questionType: q.questionType,
        options: q.options ? q.options.map((o) => o.optionText) : [],
        correctIndexes: q.options
          ? q.options.reduce(
              (acc, o, idx) => ((o.correct || o.isCorrect) ? [...acc, idx] : acc),
              []
            )
          : [],
        rawOptions: q.options || [],
      }));
    }
    return quiz;
  });

export const createQuiz = (payload) =>
  api.post("/quizzes", mapToBackend(payload)).then((r) => r.data);

export const updateQuiz = (id, payload) =>
  api.put(`/quizzes/${id}`, mapToBackend(payload)).then((r) => r.data);

export const deleteQuiz = (id) =>
  api.delete(`/quizzes/${id}`).then((r) => r.data);
