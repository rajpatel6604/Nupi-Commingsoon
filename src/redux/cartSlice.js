// import { createSlice } from "@reduxjs/toolkit";

// const initialState ={
//     cartItems:null,
//     count:0

// }

// const cartSlice = createSlice({
//     name:"cart",
//     initialState,
//     reducers:{
//         addToCart:(state,action)=>{
//             if(Array.isArray(state.cartItems)) {
//                 const existingItem = state.cartItems.find((obj) => obj?._id === action.payload?._id );

//                 if(existingItem) {
//                     existingItem.quantity = action.payload.quantity;
//                 } else {
//                     state.cartItems.push(action.payload);
//                 }

//             } else {
//                 state.cartItems = [action.payload];
//             }
//         },
//         deleteItem:(state,action)=>{

//         }
//     }
// })

// export const {addToCart,addCount} = cartSlice.actions

// export default cartSlice.reducer
