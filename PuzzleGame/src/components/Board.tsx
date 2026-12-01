import Item from "./Item";

interface Props {
  positions: number[];
}
function Board({ positions }: Props) {
  return (
    <div className="grid grid-cols-4 gap-3 bg-gray-50 p-4 shadow-lg rounded-md">
      {positions.map((item) => (
        <Item key={item} value={item} />
      ))}
    </div>
  );
}

export default Board;
