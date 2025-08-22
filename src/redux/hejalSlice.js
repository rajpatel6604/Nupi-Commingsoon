import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialState = {
  isLoggedIn: false,
  userInfo: null,
  products: [],
  profileLoading: true,
};

const hejalSlice = createSlice({
  name: "hejal",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, productId, quantity, cartId } = action.payload;
      // Check if product exists in cart
      const existingItemIndex = state.products.findIndex(
        (item) =>
          item.product?._id === productId || item.productId?._id === productId
      );

      if (existingItemIndex >= 0) {
        // Update existing item
        state.products[existingItemIndex].quantity += quantity;
        // Make sure to update cartId if provided
        if (cartId) {
          state.products[existingItemIndex].cartId = cartId;
        }
      } else {
        // Add new item
        state.products.push({
          product: product,
          productId: productId,
          quantity: quantity,
          cartId: cartId,
          _id: cartId, // Store cartId as _id as well for compatibility
        });
      }
    },

    deleteItem: (state, action) => {
      const { productId, cartId } = action.payload;

      if (state.products) {
        // Filter out the item by either productId or cartId
        state.products = state.products.filter((item) => {
          if (cartId) {
            return item.cartId !== cartId && item._id !== cartId;
          }
          if (productId) {
            return !(
              item.product?._id === productId ||
              item.productId?._id === productId ||
              item._id === productId
            );
          }
          return true;
        });
      }
    },

    increaseQuantity: (state, action) => {
      const { _id } = action.payload;

      if (state.products) {
        state.products = state.products.map((item) => {
          // Match by _id, cartId, or product id
          if (
            item._id === _id ||
            item.cartId === _id ||
            item.product?._id === _id ||
            item.productId?._id === _id
          ) {
            return { ...item, quantity: item.quantity + 1 };
          }
          return item;
        });
      }
    },

    decreaseQuantity: (state, action) => {
      const { _id } = action.payload;

      if (state.products) {
        state.products = state.products.map((item) => {
          // Match by _id, cartId, or product id
          if (
            item._id === _id ||
            item.cartId === _id ||
            item.product?._id === _id ||
            item.productId?._id === _id
          ) {
            // Don't allow quantity below 1
            const newQuantity = Math.max(1, item.quantity - 1);
            return { ...item, quantity: newQuantity };
          }
          return item;
        });
      }
    },

    // Update cart item quantity directly (for API responses that return actual quantities)
    updateCartItemQuantity: (state, action) => {
      const { cartId, quantity } = action.payload;

      if (state.products) {
        state.products = state.products.map((item) => {
          if (item._id === cartId || item.cartId === cartId) {
            return { ...item, quantity };
          }
          return item;
        });
      }
    },

    // For updating the cartId of an item (useful after API calls)
    updateCartItemId: (state, action) => {
      const { productId, cartId } = action.payload;

      if (state.products) {
        state.products = state.products.map((item) => {
          if (
            item.product?._id === productId ||
            item.productId?._id === productId
          ) {
            return { ...item, cartId, _id: cartId };
          }
          return item;
        });
      }
    },
    setCartItems: (state, action) => {
      state.products = action.payload;
    },
    resetCart: (state) => {
      state.products = [];
    },

    toggleAuthentication: (state) => {
      state.isLoggedIn = !state.isLoggedIn;
    },

    initializeCart: (state, action) => {
      state.products = action.payload;
    },

    setUserInfo: (state, action) => {
      state.userInfo = action.payload;
    },

    setTokenInCookie: (state, action) => {
      Cookies.set("accessToken", action.payload.token);
      Cookies.set("refreshToken", action.payload.refreshToken);
    },

    setAuthenticated: (state, action) => {
      state.isLoggedIn = action.payload;
    },

    logout: (state) => {
      state.isLoggedIn = false;
      state.userInfo = null;
      state.products = [];
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
    },
    setProfileLoading: (state, action) => {
      state.profileLoading = action.payload;
    },
  },
});

export const {
  addToCart,
  deleteItem,
  increaseQuantity,
  decreaseQuantity,
  updateCartItemQuantity,
  updateCartItemId,
  resetCart,
  toggleAuthentication,
  setAuthenticated,
  initializeCart,
  logout,
  setUserInfo,
  setTokenInCookie,
  setProfileLoading,
  setCartItems,
} = hejalSlice.actions;

export default hejalSlice.reducer;
