import { useReducer } from "react";
import Board from "./components/Board";
import Timer from "./components/Timer";
import Constructor from "./components/Constructor";
import HistoryTable from "./components/HistoryTable";
import useInterval from "./hooks/useInterval";
import { shuffle } from "./helper";

type GameState = {
  state: "start" | "playing" | "pause" | "finish";
  steps: number;
  positions: number[];
  timeSecs: number;
  history: { id: number; steps: number; timeSecs: number }[];
};

type ActionType = "right" | "left" | "up" | "down" | "next" | "countTime";

function reducer(state: GameState, action: ActionType): GameState {
  let curPos = state.positions.findIndex((item) => item == 0);
  if (curPos == -1) return state;
  const tmpPosition = curPos;
  switch (action) {
    case "up":
      if (curPos < 4) break;
      curPos -= 4;
      break;
    case "down":
      if (curPos > 7) break;
      curPos += 4;
      break;
    case "left":
      if ([0, 4, 8].includes(curPos)) break;
      curPos -= 1;
      break;
    case "right":
      if ([3, 7, 11].includes(curPos)) break;
      curPos += 1;
      break;
    case "countTime":
      state.timeSecs += 1;
      break;
    case "next":
      if (state.state == "pause" || state.state == "finish") {
        state.state = "start";
        state.steps = 0;
        state.timeSecs = 0;
      } else if (state.state == "start") {
        state.state = "playing";
        state.positions = shuffle(state.positions, 100);
      } else if (state.state == "playing") {
        state.state = "pause";
        state.history.push({
          id: state.history.length + 1,
          steps: state.steps,
          timeSecs: state.timeSecs,
        });
      }
      break;
  }

  // Check Completed
  if (tmpPosition !== curPos) {
    [state.positions[curPos], state.positions[tmpPosition]] = [
      state.positions[tmpPosition],
      state.positions[curPos],
    ];
    state.steps += 1;
    if ([0, 11].includes(curPos)) {
      const positionsStr = state.positions.join(",");
      if (
        positionsStr == "0,1,2,3,4,5,6,7,8,9,10,11" ||
        positionsStr == "1,2,3,4,5,6,7,8,9,10,11,0"
      ) {
        state.state = "finish";
        state.history.push({
          id: state.history.length + 1,
          steps: state.steps,
          timeSecs: state.timeSecs,
        });
      }
    }
  }

  return { ...state };
}

function App() {
  const [gameState, dispatch] = useReducer(reducer, {
    positions: shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0], 100),
    state: "start",
    steps: 0,
    timeSecs: 0,
    history: [],
  });
  useInterval(
    () => {
      dispatch("countTime");
    },
    gameState.state == "playing" ? 1000 : null,
  );

  return (
    <div
      className="w-screen py-14 px-10 flex bg-gray-100"
      onKeyDown={(e) => {
        if (gameState.state !== "playing") return;
        const key = e.key.toLowerCase();
        e.preventDefault();
        switch (key) {
          case "w":
          case "arrowup":
            dispatch("up");
            console.log("up");
            break;
          case "a":
          case "arrowleft":
            dispatch("left");
            break;
          case "s":
          case "arrowdown":
            dispatch("down");
            break;
          case "d":
          case "arrowright":
            dispatch("right");
            break;
        }
      }}
    >
      <div className="bg-white w-full flex flex-col justify-center items-center p-4 space-y-4">
        <button
          className={`py-2 px-6 ${gameState.state == "start" ? "bg-green-500" : "bg-red-500"} font-bold text-white rounded-md cursor-pointer`}
          onClick={() => {
            dispatch("next");
          }}
        >
          {gameState.state == "start" ? "Bắt đầu" : "Kết thúc"}
        </button>

        {gameState.state == "finish" && (
          <p className="uppercase text-red-500 font-bold">You Win!</p>
        )}
        <section className="flex space-x-6">
          <Board positions={gameState.positions} />
          <div className="flex flex-col text-sm space-y-4">
            <Timer seconds={gameState.timeSecs} />
            <Constructor />
          </div>
        </section>
        <HistoryTable history={gameState.history} />
      </div>
    </div>
  );
}

export default App;
