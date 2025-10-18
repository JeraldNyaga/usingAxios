import { useEffect, useState } from "react";
import { instanceAxios } from "../apiAxios";
import axios from "axios";
const BASE_URL = "https://icanhazdadjoke.com/";

export function DadJoke() {
	const [joke, setJoke] = useState("Loading...");
	async function firstRequest(cancelToken) {
		try {
			const response = await instanceAxios.get(BASE_URL, { cancelToken });
			setJoke(response.data.joke);
		} catch (error) {
			if (axios.isCancel(error)) {
				console.log("Request canceled!");
			} else {
				console.log(error.response);
			}
		}
	}

	useEffect(() => {
		const source = axios.CancelToken.source();
		firstRequest(source.token);

		return () => {
			source.cancel("API closed");
		};
	}, []);

	return <p>Joke: {joke}</p>;
}
