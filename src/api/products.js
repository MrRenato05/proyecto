import axios from "axios"

const productsApi = axios.create ({
    baseURL: "http//127.0.0:9000/api/matriculaciones"//poner el url de giova de su django
})

export const getProducts = () => productsApi.get()
