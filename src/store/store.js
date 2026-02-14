import { configureStore } from "@reduxjs/toolkit";
import productsSlice from "../features/slice";
const store = configureStore({
    reducer:{
        products: productsSlice
    }
})

export default store;