import axios from "axios";
import { useEffect, useState } from "react";

const BASE_URL = "https://icanhazdadjoke.com/";

export function DadJoke() {
    const [joke, setJoke] = useState("Loading...")
  async function firstRequest(cancelToken) {
    try {
      const response = await axios(BASE_URL, {
        headers: {
          Accept: "application/json",
        },
        cancelToken,
      });
      setJoke(response.data.joke);
    } catch (error) {
      if (axios.isCancel(error)) {
        console.log("Request canceled!");
      } else {
        console.log(error.response);
      }
    }
    return <p>Getting joke{response.data}</p>;
  }

  useEffect(() => {
    const source = axios.CancelToken.source();
    firstRequest(source.token);

    return () => {
      source.cancel("API closed");
    };
  }, []);

  return <p>Joke: {joke}</p>
}
