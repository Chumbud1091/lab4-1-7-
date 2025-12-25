import useLocalStorage from "./useLocalStorage";

function Counter() {
  const [count, setCount] = useLocalStorage("myCounter", 0);

  return (
    <div className="min-h-80 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-80">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Persistent Counter
        </h1>

        <p className="text-5xl font-semibold text-blue-600 mb-6">
          {count}
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setCount(count + 1)}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Increment
          </button>

          <button
            onClick={() => setCount(0)}
            className="px-5 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
          >
            Reset
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-4">
          Refresh the page — value persists unless reset
        </p>
      </div>
    </div>
  );
}

export default Counter;
