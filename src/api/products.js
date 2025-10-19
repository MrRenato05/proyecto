import axios from "axios"

const productsApi = axios.create ({
    baseURL: ""//poner el url de giova de su django
})

export const getProducts = () => productsApi.get()
