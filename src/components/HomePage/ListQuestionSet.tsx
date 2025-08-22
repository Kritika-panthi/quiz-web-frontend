import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { set } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../App";

export interface IListQuestionSet {
  _id: string;
  title: string;
  questionCount: number;
}

function ListQuestionSet() {
  const [questionSets, setQuestionSet] = useState<IListQuestionSet[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const Navigate = useNavigate();
  const {roleStatus} = useContext(AuthContext);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setIsLoading(false);
      return;
    }

    async function fetchData() {
      axios
        .get("http://localhost:3000/api/questions/set/list", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          setQuestionSet(response?.data?.questionSet);
          setIsLoading(false);
        })
        .catch((error) => {
          setIsLoading(false);
        });
    }

    fetchData();
  }, []);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-gray-800">Question Sets</h2>
      {roleStatus === "admin" && (
        <Link 
        to="/admin/questionset/create"
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">
           + Create QuestionSet 
        </Link>
      )} 
    </div>

      <ul className="space-y-4">
        {questionSets.map((question) => {
          const TakeQuizHandler = () => {
            Navigate(`/questionset/${question._id}/attempt`);
          };
          return (
            <li 
            key={question._id} 
            className="flex items-center justify-between bg-white border rounded-lg p-4 shadow hover:shadow-md transition">
              <p className="text-gray-700 flex items-center gap-2">
                <strong className="text-lg font-semibold text-indigo-600 whitespace-nowrap">{question.title}</strong> 
                <strong className="px-2 py-0.5 bg-gray-100 text-gray-600 text-sm rounded-full">
                  {question.questionCount}{" "}
                  questions
                </strong>
              </p>
              <button onClick={TakeQuizHandler} 
              className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
                Take Quiz
              </button>
            </li>
          );
        })}
      </ul>

      {questionSets?.length == 0 && 
      <p className="mt-6 text-center text-gray-500">
        No question sets found.
      </p>}
    </div>
  );
}

export default ListQuestionSet;