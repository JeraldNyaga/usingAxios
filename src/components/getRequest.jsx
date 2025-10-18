import { useEffect, useState } from "react";
import axios from "axios";
const BASE_URL = "https://randomfox.ca/floof/";

export function FirstRequest(){
  const [image, setImage] = useState(null)
  async function fetchData (cancelToken){
    try {
      const response = await axios(BASE_URL, { cancelToken });
      setImage(response.data.image);
      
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

  return <img style={{width: '200px', margin: '20px'}} src={image} alt="An Image of fox" />;
};
