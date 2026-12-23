"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function Home() {
  const [questions, setQuestions] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [newQuestion, setNewQuestion] = useState("");
  const getQuestionsList = async () => {
    const questionRes = await fetch(`${API}/questions`);
    const questionsList = await questionRes.json();
    setQuestions(questionsList);
  };

  const postNewQuestion = async () => {
    if (!studentName || !newQuestion) {
      alert("Нэр асуултаа бичээрэй");
      return;
    }
    const response = await fetch(`${API}/questions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student: studentName, question: newQuestion }),
    });
    if (response.ok) {
      getQuestionsList();
      setStudentName("");
      setNewQuestion("");
      alert("Амжилттай");
    }
  };

  const handleStudentName = (event) => {
    setStudentName(event.target.value);
  };
  const handleQuestion = (event) => {
    setNewQuestion(event.target.value);
  };

  useEffect(() => {
    getQuestionsList();
  }, []);
  return (
    <div className="min-h-screen bg-white px-4 py-6 text-black">
      <div className="mx-auto max-w-[600px] rounded-[28px] border border-[#deded5] bg-[#f5f5f1] px-6 py-8 sm:px-7">
        <h1 className="text-3xl font-bold text-black">📮 Асуултын самбар</h1>
        <p className="mt-2 text-lg text-black">
          Асуулт дээр дарж хариултуудыг нь харна
        </p>

        <div className="mt-8 rounded-[24px] bg-white p-6 shadow-sm">
          <input
            type="text"
            onChange={handleStudentName}
            value={studentName}
            placeholder="Таны нэр"
            className="h-20 w-full rounded-2xl border border-gray-300 bg-white px-6 text-xl text-black placeholder:text-gray-500 outline-none"
          />

          <input
            value={newQuestion}
            placeholder="Асуултаа бичнэ үү"
            onChange={handleQuestion}
            className="mt-4 h-[155px] w-full rounded-2xl border border-gray-300 bg-white px-6 py-5 text-xl text-black placeholder:text-gray-500 outline-none"
          />

          <button
            onClick={postNewQuestion}
            className="mt-5 h-[76px] w-full rounded-2xl bg-[#191817] text-xl font-bold text-white"
          >
            Асуух
          </button>
        </div>

        <div className="mt-12">
          <h2 className="mb-5 text-2xl font-bold text-black">
            ⏳ Хариулт хүлээж байна (
            {questions.filter((question) => question.answered === false).length}
            )
          </h2>

          {questions.map((questions) => {
            if (questions.answered === false) {
              return (
                <Link href={`/${questions.id}`}>
                  <div className="rounded-[24px] bg-white p-7 shadow-sm mt-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold leading-9 text-black">
                          {questions.question}
                        </h3>
                        <p className="mt-2 text-lg text-black">
                          {questions.student}
                        </p>
                      </div>
                      <span className="text-3xl text-black">›</span>
                    </div>
                  </div>
                </Link>
              );
            }
          })}
        </div>

        <div className="mt-12">
          <h2 className="mb-5 text-2xl font-bold text-black">
            ✅ Хариулсан (
            {questions.filter((question) => question.answered === true).length})
          </h2>

          {questions.map((questions) => {
            if (questions.answered === true) {
              return (
                <Link href={`/${questions.id}`}>
                  <div className="rounded-[24px] bg-white p-7 shadow-sm mt-3">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold leading-9 text-black">
                          {questions.question}
                        </h3>
                        <p className="mt-2 text-lg text-black">
                          {questions.student}
                        </p>
                      </div>
                      <span className="text-3xl text-black">›</span>
                    </div>
                  </div>
                </Link>
              );
            }
          })}
        </div>
      </div>
    </div>
  );
}
