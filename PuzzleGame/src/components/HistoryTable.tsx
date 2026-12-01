import { formatTime } from "../helper";

interface Props {
  history: { id: number; steps: number; timeSecs: number }[];
}

function HistoryTable({ history }: Props) {
  return (
    <div className="w-full flex flex-col justify-center items-center p-2 bg-gray-50 shadow-md">
      <p className="font-bold">Lịch Sử Lượt Chơi</p>

      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-gray-200/80 border-b border-gray-300 text-gray-900 font-bold">
            <th className="py-2.5 px-4 w-1/6 border-r border-gray-300">#</th>
            <th className="py-2.5 px-4 w-5/12 border-r border-gray-300">
              Bước đi
            </th>
            <th className="py-2.5 px-4 w-5/12">Thời Gian</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200/60 text-gray-800">
          {history.map((item, index) => (
            <tr
              key={item.id ?? index}
              className="hover:bg-gray-200/40 transition-colors"
            >
              <td className="py-2 px-4">{index + 1}</td>
              <td className="py-2 px-4">{item.steps}</td>
              <td className="py-2 px-4">{formatTime(item.timeSecs)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default HistoryTable;
