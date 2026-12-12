import { useEffect, useState } from "react";

export const useLocalStorage = (key, v) => {
    
  const [value, setValue] = useState(() => {
    const temp = window.localStorage.getItem(key);
    return temp ? JSON.parse(temp) : v;
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [value]);

  return [value,setValue]
};
