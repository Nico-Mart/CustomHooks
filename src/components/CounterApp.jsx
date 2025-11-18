import { UseCounter } from "../Hooks/UseCounter";

export const CounterApp = () => {
  const { count, increment, decrement, reset } = UseCounter(0);

  return (
    <>
      <h1>Contador</h1>
      <div class="d-grid gap-2 col-6 mx-auto">
        <h4>{count}</h4>
        <button class="btn btn-outline-success" onClick={() => increment(1)}>
          +1
        </button>
        <button class="btn btn-outline-danger" onClick={() => reset()}>
          Reset
        </button>
        <button
          class="btn btn-outline-warning"
          onClick={() => decrement(1, false)}
        >
          -1
        </button>
      </div>
    </>
  );
};
