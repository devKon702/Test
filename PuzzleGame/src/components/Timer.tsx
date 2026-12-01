import { formatTime } from "../helper";

interface Props {
  seconds: number;
}
function Timer({ seconds }: Props) {
  return (
    <div className="bg-emerald-100 rounded-md flex flex-col justify-center items-center font-bold min-w-40 p-4 space-y-2 shadow-md">
      <p>Đồng Hồ</p>
      <p className="text-2xl">{formatTime(seconds)}</p>
    </div>
  );
}

export default Timer;
