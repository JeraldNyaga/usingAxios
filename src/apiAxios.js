import axios from "axios";

export const instanceAxios = axios.create({
    headers: {
        Accept: 'application/json'
    }
})