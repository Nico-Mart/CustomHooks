import { useState } from "react";

export const UseCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);

  const increment = (val = 1) => {
    setCount(count + val);
  };

  const decrement = (val = 1, allowNegative = true) => {
    if (!allowNegative && count < 1) return;
    setCount(count - val);
  };

  const reset = () => {
    setCount(initialValue);
  };

  return { count, increment, decrement, reset };
};
