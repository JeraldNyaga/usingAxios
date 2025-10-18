import { useEffect } from "react";
const BASE_URL = "";

export const FirstRequest = () => {
  useEffect(() => {
    console.log("I am running");
  }, []);

  return <h2>Hey I am happy!</h2>
};


