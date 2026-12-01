import QuizBox from "./components/QuizBox";

type QuestionType = { question: string; options: string[]; answer: number };

const questions: QuestionType[] = [
  {
    question: "HTML là viết tắt của từ gì?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyper Text Markdown Language",
    ],
    answer: 0,
  },
  {
    question: "Thẻ nào dùng để chèn hình ảnh vào trang web?",
    options: ["<img>", "<image>", "<src>", "<picture>"],
    answer: 0,
  },
  {
    question: "CSS viết tắt của từ gì?",
    options: [
      "Creative Style Sheet",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Computer Style Sheets",
    ],
    answer: 1,
  },
  {
    question: "Thẻ nào dùng để tạo liên kết trong HTML?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: 0,
  },
  {
    question: "Thuộc tính nào dùng để đổi màu chữ trong CSS?",
    options: ["font-color", "text-color", "color", "font-style"],
    answer: 2,
  },
  {
    question: "Cách viết comment trong HTML là gì?",
    options: ["// comment", "# comment", "/* comment */", "<!-- comment -->"],
    answer: 3,
  },
  {
    question: "Trong JavaScript, kiểu dữ liệu nào sau đây là kiểu số?",
    options: ["'42'", "true", "42", "null"],
    answer: 2,
  },
  {
    question: "Hàm nào dùng để in ra console trong JavaScript?",
    options: ["print()", "log()", "console.log()", "echo()"],
    answer: 2,
  },
  {
    question: "Câu lệnh nào dùng để khai báo biến trong JavaScript?",
    options: ["int", "var", "define", "value"],
    answer: 1,
  },
  {
    question: "Sự kiện nào xảy ra khi người dùng nhấp chuột vào phần tử?",
    options: ["onhover", "onload", "onclick", "onchange"],
    answer: 2,
  },
];

function App() {
  return (
    <div className="w-full h-screen bg-gray-100 flex justify-center p-8">
      <QuizBox questions={questions} />
    </div>
  );
}

export default App;
