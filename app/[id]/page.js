"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const params = useParams();
  const id = params.id;
  const [answers, setAnswers] = useState([]);
  const [author, setAuthor] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [questions, setQuestions] = useState({});
  const getQuestionsList = async () => {
    const questionRes = await fetch(`${API}/questions/${id}`);
    const questionsList = await questionRes.json();
    console.log(questionsList);
    setQuestions(questionsList);
  };
  const getAnswerList = async () => {
    const answerRes = await fetch(`${API}/questions/${id}/answers`);
    const answerList = await answerRes.json();
    setAnswers(answerList);
  };

  const newAnswerBtn = async () => {
    if (!author || !newAnswer) {
      alert("ner hariultaa bich");
    }
    const response = await fetch(`${API}/questions/${id}/answers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author: author, answer: newAnswer }),
    });
    if (response.ok) {
      getQuestionsList();
      alert("succes");
    }
  };

  const handleAuthor = (event) => {
    setAuthor(event.target.value);
  };
  const handleAnswer = (event) => {
    setNewAnswer(event.target.value);
  };

  useEffect(() => {
    getQuestionsList();
    getAnswerList();
  }, []);
  return (
    <div className="min-h-screen bg-white px-4 py-8 text-black">
      {questions.status === 404 ? (
        <div className="h-screen w-screen flex justify-center items-center">
          <div className="rounded-[24px] bg-white p-18 shadow-2xl mt-3">
            <h1 className="text-3xl font-semibold">Ийм асуулт алга!</h1>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[600px] rounded-[28px] border border-[#deded5] bg-[#f5f5f1] px-6 py-8 sm:px-7">
          <Link
            href={`/`}
            className="mb-8 inline-block text-xl font-semibold text-black"
          >
            ← Бүх асуулт
          </Link>
          <div className="rounded-[24px] bg-white p-8 shadow-sm">
            {questions.answered === true ? (
              <p className="text-lg font-semibold text-black">✅ Хариулсан</p>
            ) : (
              <p className="text-lg font-semibold text-black">
                ⏳ Хариулт хүлээж байна
              </p>
            )}

            <h1 className="mt-5 text-3xl font-bold leading-tight text-black">
              {questions.question}
            </h1>

            <p className="mt-5 text-xl text-black">{questions.student}</p>
          </div>

          {answers.length > 0 ? (
            <h2 className="mb-5 mt-12 text-2xl font-bold text-black">
              Хариултууд ({answers.length})
            </h2>
          ) : (
            <h2 className="mb-5 mt-12 text-2xl font-bold text-red-600">
              Хариулт алга
            </h2>
          )}

          {answers.map((answer) => {
            return (
              <div className="rounded-[24px] bg-white p-8 shadow-sm mt-3">
                <p className="text-xl leading-[1.8] text-black">
                  {answer.answer}
                </p>

                <p className="mt-4 text-lg font-semibold text-black">
                  {answer.author}
                </p>
              </div>
            );
          })}
          <div className="mt-12 rounded-[24px] bg-white p-7 shadow-sm">
            <input
              type="text"
              onChange={handleAuthor}
              placeholder="Таны нэр"
              className="h-20 w-full rounded-2xl border border-gray-300 bg-white px-6 text-xl text-black placeholder:text-gray-500 outline-none"
            />

            <input
              placeholder="Хариултаа бичнэ үү"
              onChange={handleAnswer}
              className="mt-5 h-[155px] w-full rounded-2xl border border-gray-300 bg-white px-6 py-5 text-xl text-black placeholder:text-gray-500 outline-none"
            />

            <button
              onClick={newAnswerBtn}
              className="mt-5 h-[76px] w-full rounded-2xl bg-[#191817] text-xl font-bold text-white"
            >
              Хариулах
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
