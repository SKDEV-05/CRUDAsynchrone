import { createSlice } from "@reduxjs/toolkit";
import { addData, deleteData, getData, updateData } from "../thunks/thunks";

const productsSlice = createSlice({
    name: 'products',
    initialState: {
        items: [],
    },
    reducers: {}, // no normal reducers yet
    extraReducers: (builder) => {
        builder
        .addCase(getData.fulfilled, (state, action) => {
            state.items = action.payload;
        })
        .addCase(addData.fulfilled, (state, action) => {
            state.items.push(action.payload);
        })
        .addCase(deleteData.fulfilled, (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload.id);
        })
        .addCase(updateData.fulfilled, (state, action) => {
            const index = state.items.findIndex(item => item.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
        })
    }
});

export default productsSlice.reducer;
