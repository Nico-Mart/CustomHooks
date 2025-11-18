import { useState } from "react";

export const useFetch = () => {
  const [state, setState] = useState({
    data: null,
    isLoading: true,
    errors: null,
  });

  const { data, isLoading, errors } = state;

  const fetchData = async (url, method, bodyData) => {
    if (!url) return;
    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json; charset=UTF-8",
        },
        body:
          method == "GET" || method == "DELETE"
            ? null
            : JSON.stringify(bodyData),
      });
      const data = await res.json();
      setState({
        data,
        isLoading: false,
        errors: null,
      });
    } catch (error) {
      setState({
        data: null,
        isLoading: false,
        errors: error.message,
      });
    }
  };
  return { data, isLoading, errors, fetchData };
};
