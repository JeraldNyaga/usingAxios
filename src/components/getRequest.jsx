import { useEffect } from "react";
import axios from "axios";
const BASE_URL = "https://randomfox.ca/floof/";

export function FirstRequest(){
  async function fetchData (cancelToken){
    try {
      const response = await axios(BASE_URL, { cancelToken });
      console.log(response.data);
      
    } catch (error) {
      if (axios.isCancel(error)) {
        console.log('Request canceled')
      } else {
        console.log(error.response);
      }
    }
  };
  useEffect(() => {
    const source = axios.CancelToken.source();
    fetchData(source.token);

    return () =>{
        source.cancel('API closed')
    }
  }, []);

  return <h2>Hey I am happy!</h2>;
};
