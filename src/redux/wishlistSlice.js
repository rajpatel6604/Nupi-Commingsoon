import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    wishlistItems: null
}

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        initializeWishlist: (state, action) => {
            state.wishlistItems = action.payload;
        },
        ToggleWishlist: (state, action) => {
            if(!Array.isArray(state.wishlistItems)) {
                state.wishlistItems = [action.payload];
            } else if (!state.wishlistItems.some(item => item?._id === action.payload?._id)) {
                state.wishlistItems.push(action.payload);
            } else {
                state.wishlistItems = state.wishlistItems.filter((item) => item?._id !== action.payload?._id);
            }
        },
        removeFromWishlist: (state, action) => {
            if (Array.isArray(state.wishlistItems)) {
                state.wishlistItems = state.wishlistItems.filter((item) => item?._id !== action.payload?._id);
            }
        },
        clearWishlist: (state) => {
            state.wishlistItems = [];
        }
    }
})

export const { ToggleWishlist, removeFromWishlist, clearWishlist, initializeWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;