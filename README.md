## First Request

- import axios
- axios.get(url)
- axios.post(url)
- axios.patch/put(url)
- axios.delete(url)

- default get axios(url)

- returns a promise
- response data located in data object
- error in error.response

```
import axios from 'axios'

const fetchData = async ()=> {
    try {
        // axios.get(), axios.post(), axios.put(), axios.delete()

        const response = await axios(url)

        console.log(response); 
    } catch.log(error.response)
}
```

## Strict Mode
- Fires twice meaning that the API will be called twice.
- Add a cleanup function courtesy of Axios default functions etc

```
// Pass in a cancelToken param to anynomous function
const fetchData = async (cancelToken) => {
    try {
        const response = await axios(BASE_URL, { cancelToken })
    } catch (error) {
        if (axios.isCancel(error)) {
            console.log('Request canceled')
        } else{
            console.log(error.response)
        }
    }
}
// Next have the useEffect that will utilize the cleanUp function using the token

useEffect(() => {
    // get the token
    const source = axios.cancelToken.source()
    fetchData(source.token)

    return () => {
        source.cancel('API closed')
    }
}, [])
```
- Later on have the return statement if it is a component
