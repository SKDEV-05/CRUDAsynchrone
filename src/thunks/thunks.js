import {createAsyncThunk } from "@reduxjs/toolkit";
import { addProductAPI, deleteProductAPI, getProductsAPI, updateProductAPI } from "../api/api";

export const getData = createAsyncThunk(
    "products/get",
    ()=>{
     const  response = getProductsAPI()
      return response;
    }
)

export const addData = createAsyncThunk(
    "products/add",
    (product)=>{
     const  response = addProductAPI(product)
      return response;
    }
)

export const deleteData = createAsyncThunk(
    "products/delete",
    (product)=>{
     const  response = deleteProductAPI(product)
      return response;
    }
)

export const updateData = createAsyncThunk(
    "products/update",
    (formData)=>{
     const  response = updateProductAPI(formData.id, formData)
      return response;
    }
)