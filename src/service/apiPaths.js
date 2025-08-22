/**
 * API paths for various CRUD operations
 */
export const apiPaths = {
  // Authentication
  Signup: "auth/signup",
  VerifySignupOtp: "auth/signup/verify",
  Signin: "auth/login",
  ForgotPassword: "auth/forgot-password",
  verifyOTP: "auth/forgot-password/verify",
  VerifyPassword: "auth/forgot-password",
  Google: "auth/google",
  logout: "auth/logout",
  deleteAccount: "auth/delete-account",

  //Contact
  contactUs: "contact-us",  

  //Categories
  getCategories: "category",

  //Products
  getProducts: "product",
  homeProducts: "product/home/famous",
  SearchProducts: "product/quick/search",
  updateProductView: 'product/view',

  //Cart
  addToCart: "cart",
  updateQuantity: "cart",
  clearCart: "cart/all",
  removeFromCart: "cart",
  getCartProducts: "cart",

  //Banner
  getBanner: "banner",

  //Profile
  getProfile: "profile",
  UpdateProfile: "profile",

  // Address
  AddAddress: "profile/address",
  getAddress: "profile/address",
  deleteAddress: "profile/address",

  //Payment
  verifyPayment: "/order/verify",

  //Order
  orderHistory: "order/order-history",
  wishlist: "profile/wishlist",
  createOrder: "order",
  calculateDistance: "order/distance",

  //Rating
  addRatings: "rating",
  getRatings: "rating",
  updateReview: "rating",
  deleteReview: "rating",
  likeRating: "rating/like",
  disLikeRating: "rating/dislike",

  //offer
  getActiveCoupons: "coupon/active/all",
  applyCoupon: "coupon/apply",

  //Distributor
  DistributorInquiry: "distributors",

  // wholesaler
  wholesale: "wholesale",
};
