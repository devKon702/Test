import { useState } from "react";
import OptionItem from "./OptionItem";

type QuestionType = { question: string; options: string[]; answer: number };

interface Props {
  questions: QuestionType[];
}

function QuizBox({ questions }: Props) {
  const [currentQuiz, setCurrentQuiz] = useState<{
    index: number;
    content: QuestionType;
  }>({ index: 0, content: questions[0] });
  const [score, setScore] = useState(0);
  const [isSelected, setIsSelected] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col shadow-md bg-white p-4 h-fit w-11/12 min-w-100 max-w-150">
      <p className="text-3xl font-bold text-red-600 text-center mb-4">
        MindX Quiz
      </p>
      {!done ? (
        <>
          <div className="flex justify-between items-end font-bold mb-4">
            <span>{`Câu hỏi ${currentQuiz.index + 1}/${questions.length}`}</span>
            <span className="text-red-500 text-sm">{`Điểm: ${score}`}</span>
          </div>
          <p className="text-lg font-medium mb-2">
            {currentQuiz.content.question}
          </p>
          <div className="space-y-2">
            {currentQuiz.content.options.map((item, index) => (
              <OptionItem
                key={"" + currentQuiz.index + index}
                value={item}
                isCorrect={index == currentQuiz.content.answer}
                showCorrect={isSelected}
                onClick={() => {
                  setIsSelected(true);
                  if (currentQuiz.content.answer == index) {
                    setScore((prev) => prev + 1);
                  }
                }}
              />
            ))}
          </div>
          <button
            disabled={!isSelected}
            className="disabled:bg-gray-300 bg-red-500 font-bold text-white rounded-md py-2 mt-4 cursor-pointer disabled:cursor-auto"
            onClick={() => {
              if (currentQuiz.index == questions.length - 1) {
                setDone(true);
              }
              setCurrentQuiz((prev) => ({
                index: prev.index + 1,
                content: questions[prev.index + 1],
              }));
              setIsSelected(false);
            }}
          >
            {currentQuiz.index == questions.length - 1
              ? "Kết thúc"
              : "Câu tiếp theo"}
          </button>
        </>
      ) : (
        <div className="flex flex-col justify-center space-y-2">
          <p className="font-bold text-center text-xl">Kết quả</p>
          <p className="text-center font-medium">
            Bạn đã đạt được{" "}
            <span className="text-red-500 font-bold">{score}</span>/
            {questions.length} điểm
          </p>
          <button
            className="bg-red-500 text-white font-medium py-2 px-4 rounded-md w-fit mx-auto cursor-pointer"
            onClick={() => {
              setCurrentQuiz({ index: 0, content: questions[0] });
              setScore(0);
              setIsSelected(false);
              setDone(false);
            }}
          >
            Làm lại
          </button>
        </div>
      )}
    </div>
  );
}

export default QuizBox;
