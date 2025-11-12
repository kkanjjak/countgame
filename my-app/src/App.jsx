import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function Btn({ name, onClick }) {
  return (
    <>
      <button
        onClick={onClick}
        className="bg-red-500 px-2 py-3 rounded-2xl m-auto text-white text-2xl cursor-"
      >
        {name}
      </button>
    </>
  );
}
function StartBtn({ name, onClick }) {
  return (
    <>
      <button
        onClick={onClick}
        className="bg-red-500 px-2 py-3 rounded-2xl m-auto text-white text-2xl cursor-"
      >
        {name}
      </button>
    </>
  );
}
function App() {
  const [showResult, setShowResult] = useState(false);
  const [count, setCount] = useState(0);
  const [a, setA] = useState(false);
  useEffect(() => {
    if (a) {
      const timer = setTimeout(() => {
        setShowResult(true);
      }, 10000); // 10초 = 10000ms

      return () => clearTimeout(timer); // cleanup
    }
  }, [a]);
  const console = (
    <>
      <div className="text-3xl mb-10">{count}회 클릭했습니다</div>
      <Btn
        name="클릭!!"
        onClick={() => {
          setCount(count + 1);
        }}
      />
    </>
  );

  return (
    <>
      <div className="mx-auto flex flex-col justify-center items-center">
        <h1 className="mb-10 text-5xl">니가 몇 번이나 누를 수 있는데</h1>
        {!a ? (
          <StartBtn
            name="시작"
            onClick={() => {
              setA(!a);
            }}
          />
        ) : !showResult ? (
          console
        ) : (
          <div className="text-3xl mt-10 text-red-600">
            ㅋㅋㅋㅋ 겨우 {count}번?{" "}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
