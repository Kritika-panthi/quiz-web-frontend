import React, { useState } from "react";
import type { IAttempQuestionForm } from "../../pages/QuestionSet/AttemptQuizPage";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import axios from "axios";

export interface IAttemptQuizFinalData {
  questionSet: string;
  responses: {
    questionId: string;
    selectedChoicesIds: string[];
  }[];
}
interface IResult {
  score: number;
  total: number;
  details: {
    questionId: string;
    selectedChoicesIds: string[];
    isCorrect: boolean;
  }[];
}

function AttemptQuizForm({
  questionSet,
}: {
  questionSet: IAttempQuestionForm;
}) {
  const [result, setResult] = useState<IResult | null>(null);

  const defaultValues: IAttempQuestionForm = {
    ...questionSet,
  };
  const methods = useForm({ defaultValues });

  const { watch, register, handleSubmit } = methods;
  console.log("form values => ", watch());

  const onSubmitHandler = (data: IAttempQuestionForm) => {
    const accessToken = localStorage.getItem("accessToken");

    const finalData: IAttemptQuizFinalData = {
      questionSet: data?._id,
      responses: data?.questions?.map((question) => {
        return {
          questionId: question?._id,
          selectedChoicesIds: question?.choices
            ?.filter((choice) => choice?.selected)
            ?.map((ch) => ch?._id),
        };
      }),
    };

    axios
      .post("http://localhost:3000/api/questions/answer/attempt", finalData, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((res) => {
        console.log("Backend response =>", res.data);

        // Handle both wrapped & direct formats
        if (res.data?.result) {
          setResult(res.data.result);
        } else {
          setResult(res.data);
        }
        alert("Answer Set Updated Successfully");
        if (res?.data) {
          setResult(res.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <FormProvider {...methods}>
        <form 
        onSubmit={handleSubmit(onSubmitHandler)}
        className="space-y-6 bg-white rounded-xl shadow p-6"
        >
          <div className="mb-4">
            <label className="block font-medium text-2xl text-gray-700 mb-2">
              Quiz Title
            </label>
            
            <input
              {...register("title")}
              placeholder="Enter Title"
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <CreateQuestions />
          <button type="submit" 
          className="w-full py-2 px-4 text-lg font-medium bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">
            Submit
          </button>
        </form>
      </FormProvider>

      {/* Display Score */}
      {result && (
        <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-xl shadow">
          <h2 className="text-2xl font-semibold text-green-700">
            Your Score: {result.score} / {result.total}
          </h2>
          <div className="mt-4 space-y-2">
            {result.details.map((d, i) => (
              <div
                key={i}
                className={`p-3 rounded ${
                  d.isCorrect ? "bg-green-100" : "bg-red-100"
                }`}
              >
                <p className="font-medium">
                  Question ID: {d.questionId} –{" "}
                  {d.isCorrect ? "✅ Correct" : "❌ Wrong"}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CreateQuestions() {
  const { control } = useFormContext<IAttempQuestionForm>();

  const { fields } = useFieldArray({
    control,
    name: "questions",
  });

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-gray-800"> Attempt Questions</h1>
      {fields?.map((field, index) => {
        return (
          <div key={index}
          className="p-4 border rounded-lg shadow-sm bg-gray-50">
            <p className="text-gray-900 font-medium mb-3">
              {field?.questionText}
            </p>
            <CreateChoices questionIndex={index} />
          </div>
        );
      })}
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<IAttempQuestionForm>();

  const { fields } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  return (
    <div className="space-y-2 pl-4">
      {fields?.map((field, index) => {
        return (
          <div
            key={index}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="checkbox"
              {...register(
                `questions.${questionIndex}.choices.${index}.selected`
              )}
              className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <p className="text-gray-700">{field?.text}</p>
          </div>
        );
      })}
    </div>
  );
}

export default AttemptQuizForm;
