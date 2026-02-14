import axios from "axios";




const API_URL = "/products";


export const getProductsAPI = async () => {
    const response = await axios.get(API_URL);
    return response.data;
}

export const addProductAPI = async (product) => {
    const response = await axios.post(API_URL, product);
    return response.data;
}

export const deleteProductAPI = async (product) => {
    console.log("Attempting to delete product:", product);
    console.log("Request URL:", `${API_URL}/${product.id}`);
    const response = await axios.delete(`${API_URL}/${product.id}`);
    return response.data;
}
export const updateProductAPI = async (formDataID, formData) => {
    const response = await axios.put(`${API_URL}/${formDataID}`, formData);
    return response.data;
} 