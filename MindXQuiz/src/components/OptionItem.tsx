import { useState } from "react";

interface Props {
  value: string;
  isCorrect: boolean;
  showCorrect: boolean;
  onClick: () => void;
}

function OptionItem({ value, isCorrect, showCorrect, onClick }: Props) {
  const [clicked, setClicked] = useState(false);
  const show: boolean | null = (showCorrect && isCorrect) || clicked;
  return (
    <div
      data-correct={isCorrect}
      data-disable={showCorrect && !clicked && !isCorrect}
      className={`cursor-pointer border-2 border-gray-200 rounded-md p-2 font-semibold hover:bg-gray-50 data-[disable=true]:cursor-not-allowed ${show ? "data-[correct=true]:bg-green-50 data-[correct=true]:border-green-500 data-[correct=false]:bg-red-50 data-[correct=false]:border-red-500" : ""}`}
      onClick={() => {
        if (showCorrect) return;
        onClick();
        setClicked(true);
      }}
    >
      {value}
    </div>
  );
}

export default OptionItem;
