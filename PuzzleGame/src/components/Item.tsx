import { THEME_COLORS } from "../constants";

interface Props {
  value: number;
}
function Item({ value }: Props) {
  return (
    <div
      className={`${THEME_COLORS[value].bgColor} ${THEME_COLORS[value].textColor} font-bold size-30 rounded-md flex items-center justify-center`}
    >
      <span>{value}</span>
    </div>
  );
}

export default Item;
