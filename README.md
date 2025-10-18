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