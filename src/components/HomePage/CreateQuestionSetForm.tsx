import axios from "axios";
import { FormProvider, useFieldArray, useForm, useFormContext } from "react-hook-form";

export interface QuestionSetForm {
    title: string;
    questions: {
        questionText: string;
        choices: { label: string; text: string, correctAnswer: boolean} [];
    }[];
}

function CreateQuestionSetForm(){
    const defaultValues: QuestionSetForm = {
        title: "",
        questions: [
            {
                questionText: "",
                choices: [],    
            },
        ],
    };

    const methods = useForm({defaultValues});
    const {register, watch, handleSubmit} = methods;
    console.log("form vaues =>", watch());

    const onsubmitHandler =(data: QuestionSetForm) => {
        const accessToken = localStorage.getItem("accessToken");
        axios.post("http://localhost:3000/api/admin/questionset/create", data, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        })
        .then((res) => {
            alert("Question Set Created Successfully");
        })
        .catch((err) => {});
    };

    return(
       <div className="max-w-3xl mx-auto p-6 m-7 bg-blue-50/90 rounded-2xl shadow-lg outline-1 outline-indigo-500">
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(onsubmitHandler)} className="space-y-6">
                    <div className="flex flex-col">
                        <label className="text-gray-700 font-bold mb-2 text-3xl">Quiz Title</label>
                        <input
                            {...register("title")}
                            placeholder="Enter Your Title"
                            className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200"
                        />
                    </div>

                    <CreateQuestion />

                    <div className="text-center mt-6">
                        <button
                            type="submit"
                            className="bg-indigo-500 hover:bg-purple-600 text-white font-bold px-6 py-3 rounded-2xl shadow-md transition-all"
                        >
                            Create Question Set
                        </button>
                    </div>
                </form>
            </FormProvider>
        </div>
    );
}

function CreateQuestion() {
    const {register, control} = useFormContext<QuestionSetForm>();
    const  { fields, append, remove} = useFieldArray({
        control,
        name: "questions",
    });

    const AddQuestion = () => {
        append({
            questionText: "",
            choices: [],
        });
    };



    return (
        <div className="space-y-4 ">
            {fields.map((field, index) => {
                const RemoveQuestionHandler = () => remove(index);

                return (
                    <div
                        key={field.id}
                        className="relative p-4 bg-gray-50 border border-gray-200 rounded-2xl shadow hover:shadow-lg transition"
                    >
                        <div className="absolute -top-3 left-4 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            Q{index + 1}
                        </div>

                        <input
                            {...register(`questions.${index}.questionText`)}
                            placeholder="Enter your Question"
                            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200 mb-3"
                        />

                        <CreateChoices questionIndex={index} />

                        <div className="flex justify-end mt-3">
                           <button
                                type="button"
                                onClick={RemoveQuestionHandler}
                                className="flex items-center justify-center w-9 h-9 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full shadow-md"
                                title="Remove Question"
                            >
                                ✕
                            </button>

                        </div>
                    </div>
                );
            })}

            <button
                type="button"
                onClick={AddQuestion}
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-xl font-semibold transition"
            >
                + Add Question
            </button>
        </div>
    );
}

function CreateChoices({questionIndex}: {questionIndex: number}) {
    const {register, control} = useFormContext<QuestionSetForm>();

    const { append, remove, fields} = useFieldArray({
        control,
        name: `questions.${questionIndex}.choices`,
    });

    const AddChoices = () => {
        append({
            label: fields?.length.toString(),
            text: "",
            correctAnswer: false,                       
        });
    };

    return (
        <div className="space-y-2 mt-3">
            {fields?.map((field, index) => {
                const RemoveChoiceHandler = () => {
                remove(index);
                };

                return (
                    <div
                        key={field.id}
                        className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-2 hover:border-indigo-500 hover:shadow transition"
                    >
                        <label className="flex items-center gap-1">
                            <input
                                type="checkbox"
                                {...register(
                                    `questions.${questionIndex}.choices.${index}.correctAnswer`
                                )}
                                className="accent-indigo-500 w-5 h-5"
                            />
                            <span className="text-gray-700 text-sm"></span>
                        </label>
                        <input
                            {...register(`questions.${questionIndex}.choices.${index}.text`)}
                            placeholder="Enter choice text"
                            className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
                        />
                        <button
                            type="button"
                            onClick={RemoveChoiceHandler}
                            className=" hover:text-red-600 text-gray-500 font-semibold p-2 rounded-full text-lg transition"
                            title="Remove Choice"
                        >
                            ✕
                        </button>
                    </div>
                );
            })}
            <button onClick={AddChoices} type="button" 
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded-xl text-sm transition"
            > 
            + Add Choice
            </button>
        </div>
    );
    


}
export default CreateQuestionSetForm;