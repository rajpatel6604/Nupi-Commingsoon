import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  decreaseQuantity,
  increaseQuantity,
  deleteItem,
  resetCart,
  setCartItems,
} from "../../redux/hejalSlice";
import ApiService from "../../service/ApiService";
import { apiPaths } from "../../service/apiPaths";
import toast from "react-hot-toast";
import {
  Trash2,
  ShoppingBag,
  ArrowLeft,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Tag,
  Gift,
  ShoppingCart,
} from "lucide-react";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [processingItemId, setProcessingItemId] = useState(null);
  const cartItems = useSelector((state) => state.hejal.products) || [];
  const isLoggedIn = useSelector((state) => state.hejal.isLoggedIn);
  const isProfileLoading = useSelector((state) => state.hejal.profileLoading);
  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [snapShotCartItems, setSnapShotCartItems] = useState(null);
  const [freeProducts, setFreeProducts] = useState(null);
  const userProfile = useSelector((state) => state.hejal.profile);
  console.log("Cartitem", cartItems);

  // Calculate cart total and item count
  const [cartSummary, setCartSummary] = useState({
    subtotal: 0,
    gstAmount: 0,
    otherCharges: 0,
    total: 0,
    itemCount: 0,
    discount: 0,
  });

  // Fetch cart items when component mounts
  useEffect(() => {
    if (isLoggedIn) {
      fetchCartItems();
    }
  }, [isLoggedIn]);

  // Fetch cart items from API
  const fetchCartItems = async () => {
    setIsLoading(true);
    try {
      const response = await ApiService({
        method: "GET",
        endpoint: apiPaths.getCartProducts,
      });

      if (response.success && response.data) {
        dispatch(setCartItems(response.data));
      } else {
        toast.error("Failed to fetch cart items");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to fetch cart items";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate cart summary
  useEffect(() => {
    if (cartItems.length > 0) {
      const subtotal = cartItems.reduce((total, item) => {
        // Get the product object consistently
        const product = item.product;
        // Get the price, with fallbacks if price fields aren't available
        const price = product?.discountedAmount ?? product?.price ?? 0;
        return total + price * item.quantity;
      }, 0);

      // Calculate GST amount for each product
      const gstAmount = cartItems.reduce((total, item) => {
        const product = item.product;
        // Sum all GST components
        const productGst =
          (parseFloat(product?.cgst?.$numberDecimal || 0) +
            parseFloat(product?.sgst?.$numberDecimal || 0) +
            parseFloat(product?.igst?.$numberDecimal || 0)) /
          100;

        const price = product?.discountedAmount ?? product?.price ?? 0;
        const itemGst = price * productGst * item.quantity;
        return total + itemGst;
      }, 0);
      // Calculate other charges based on otherChargesType
      const otherCharges = cartItems.reduce((total, item) => {
        const product = item.product;
        const productPrice = product?.discountedAmount ?? product?.price ?? 0;
        const chargeValue = parseFloat(
          product?.otherCharges?.$numberDecimal ?? 0
        );

        if (product?.otherChargesType === "percentage") {
          // If percentage, calculate the percentage of the price
          return total + productPrice * (chargeValue / 100) * item.quantity;
        } else if (product?.otherChargesType === "amount") {
          // If amount, add the fixed amount per quantity
          return total + chargeValue * item.quantity;
        }

        return total;
      }, 0);
      const itemCount = cartItems.reduce(
        (count, item) => count + item.quantity,
        0
      );

      // Calculate discount and final total
      let discount = 0;
      let total = subtotal + gstAmount + otherCharges;

      if (appliedCoupon) {
        discount = appliedCoupon.discountAmount || 0;
        total =
          appliedCoupon.finalTotal ||
          subtotal + gstAmount + otherCharges - discount;
      }

      setCartSummary({
        subtotal,
        gstAmount,
        otherCharges,
        discount,
        total,
        itemCount,
      });
    } else {
      setCartSummary({
        subtotal: 0,
        gstAmount: 0,
        otherCharges: 0,
        discount: 0,
        total: 0,
        itemCount: 0,
      });
    }
  }, [cartItems, appliedCoupon]);

  // Redirect if not logged in
  useEffect(() => {
    if (isProfileLoading) return;
    if (!isLoggedIn) {
      navigate("/signin", { state: { from: "/cart" } });
    }
  }, [isLoggedIn, navigate, isProfileLoading]);

  // Handle quantity change
  const handleUpdateQuantity = async (
    cartId,
    productId,
    currentQuantity,
    action
  ) => {
    if (!cartId) return;

    let newQuantity;
    if (action === "increase") {
      newQuantity = 1;
    } else if (action === "decrease") {
      if (currentQuantity <= 1) return;
      newQuantity = -1;
    }

    // Find the product to check stock
    const cartItem = cartItems.find((item) => item._id === cartId);
    if (!cartItem) return;
    setProcessingItemId(cartId);
    try {
      await ApiService({
        method: "PUT",
        endpoint: `${apiPaths.updateQuantity}/${cartId}`,
        data: {
          quantity: newQuantity,
        },
      });

      if (action === "increase") {
        dispatch(increaseQuantity({ _id: cartId }));
      } else if (action === "decrease") {
        dispatch(decreaseQuantity({ _id: cartId }));
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to update quantity";
      toast.error(errorMessage);
    } finally {
      setProcessingItemId(null);
    }
  };

  // Remove item from cart
  const handleRemoveItem = async (cartId) => {
    if (!cartId) return;

    setProcessingItemId(cartId);
    try {
      await ApiService({
        method: "DELETE",
        endpoint: apiPaths.removeFromCart + "/" + cartId,
      });

      dispatch(deleteItem({ cartId }));
      toast.success("Item removed from cart");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to remove item";
      toast.error(errorMessage);
    } finally {
      setProcessingItemId(null);
    }
  };

  // Clear entire cart
  const handleClearCart = async () => {
    if (cartItems.length === 0) return;

    setIsLoading(true);
    try {
      await ApiService({
        method: "POST",
        endpoint: apiPaths.clearCart,
      });

      dispatch(resetCart());
      toast.success("Cart cleared successfully");
      setAppliedCoupon(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to clear cart");
    } finally {
      setIsLoading(false);
    }
  };

  // Apply coupon code
  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }

    setCouponLoading(true);
    try {
      const response = await ApiService({
        method: "GET",
        endpoint: `${apiPaths.applyCoupon}/${couponCode}`,
      });

      if (response?.success && response?.data) {
        // now take snapshot
        !appliedCoupon && setSnapShotCartItems(cartItems);

        // Store the coupon code and the new total
        const couponObj = {
          code: couponCode,
          // discountAmount: discountAmount,
          // finalTotal: discountedTotal,
        };
        if (response.data?.totalCartValue) {
          couponObj.finalTotal = response.data.totalCartValue;
          couponObj.discountAmount =
            cartSummary.subtotal +
            cartSummary.gstAmount -
            response.data.totalCartValue;
        }

        if (response.data?.updatedProductsPrice) {
          if (!Array.isArray(cartItems)) return window.location.reload();
          const tempCartItems = structuredClone(cartItems);
          for (let i in response.data?.updatedProductsPrice) {
            const tempCartItemProduct = tempCartItems.find(
              (obj) => obj.product._id === i
            );
            console.log("this is temp cartitem : ", tempCartItemProduct);
            if (tempCartItemProduct) {
              tempCartItemProduct.product.discountedAmount =
                response.data?.updatedProductsPrice[i];
            } else {
              return window.location.reload();
            }
          }
          dispatch(setCartItems(tempCartItems));
        }

        if (response.data?.newFreeProductsAdded) {
          setFreeProducts([response.data?.newFreeProductsAdded]);
        }
        // Create a coupon object with the necessary information

        setAppliedCoupon(couponObj);
        toast.success("Coupon applied successfully");
      } else {
        toast.error(response.message || "Invalid coupon code");
      }
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "Failed to apply coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  // Remove applied coupon
  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    dispatch(setCartItems(snapShotCartItems));
    setFreeProducts(null);
    toast.success("Coupon removed successfully");
  };

  // Proceed to checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    navigate("/checkout", {
      state: {
        cartSummary,
        appliedCoupon: appliedCoupon ? couponCode : null,
      },
    });
  };

  // Continue shopping
  const continueShopping = () => {
    navigate("/shop");
  };

  if (isProfileLoading) {
    return (
      <div className="flex justify-center items-center p-12">
        <Loader2 size={32} className="animate-spin text-secondColor" />
      </div>
    );
  }

  // Empty cart view
  if (cartItems.length === 0 && !isLoading) {
    return (
      <div className="min-h-[70vh] max-w-6xl mx-auto px-4 py-12 flex flex-col items-center justify-center">
        <div className="text-secondColor mb-6">
          <ShoppingBag size={64} />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold mb-4">
          Your Cart is Empty
        </h1>
        <p className="text-gray-600 mb-8 text-center max-w-md">
          Looks like you haven't added any products to your cart yet.
        </p>
        <button
          onClick={continueShopping}
          className="flex items-center gap-2 px-6 py-3 bg-[#182134] text-white rounded-lg hover:bg-[#182134] transition-all"
        >
          <ArrowLeft size={20} />
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-8">
        Your Cart ({cartSummary.itemCount} items)
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3 w-full">
          {isLoading ? (
            <div className="flex justify-center items-center p-12">
              <Loader2 size={32} className="animate-spin text-secondColor" />
            </div>
          ) : (
            <>
              <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-4">
                <div className="flex items-center">
                  {freeProducts && (
                    <Gift size={20} className="mr-2 text-blue-600" />
                  )}
                  {freeProducts && (
                    <div className="text-2xl font-semibold pl-0 p-4 border-b">
                      Free Products
                    </div>
                  )}
                </div>
                {freeProducts &&
                  freeProducts.map((item) => {
                    // Get the product object consistently
                    const product = item.product;
                    // Use optional chaining and nullish coalescing for safe property access
                    const originalPrice = product?.price ?? 0;
                    const discountedPrice =
                      product?.discountedAmount ?? originalPrice;
                    // Calculate GST for this product
                    const cgst = parseFloat(product?.cgst?.$numberDecimal || 0);
                    const sgst = parseFloat(product?.sgst?.$numberDecimal || 0);
                    const igst = parseFloat(product?.igst?.$numberDecimal || 0);
                    const totalGst = cgst + sgst + igst;

                    const gstAmountperItem = (discountedPrice * totalGst) / 100;

                    return (
                      <div
                        key={item?._id}
                        className="p-4 border-b last:border-b-0 flex flex-col sm:flex-row gap-4"
                      >
                        {/* Product Image */}
                        <div className="sm:w-24 h-24 flex-shrink-0">
                          <img
                            src={product?.productImages?.[0]}
                            alt={product?.productName || "Product"}
                            className="w-full h-full object-contain rounded-md cursor-pointer"
                            onClick={() => navigate(`/product/${product?._id}`)}
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-grow">
                          <div className="flex flex-col sm:flex-row sm:justify-between">
                            <div>
                              <h3
                                className="font-medium text-lg cursor-pointer hover:text-secondColor"
                                onClick={() =>
                                  navigate(`/product/${product?._id}`)
                                }
                              >
                                {product?.productName}
                              </h3>

                              {/* Only show weight if available */}
                              {product?.weight && (
                                <p className="text-sm text-gray-500 mt-1">
                                  Net Qty: {product.weight}
                                </p>
                              )}

                              {
                                <div className="flex flex-col mt-2">
                                  <div className="flex items-center">
                                    <span className="font-medium mr-2">₹0</span>
                                    {
                                      <>
                                        <span className="text-gray-500 text-sm line-through mr-2">
                                          ₹{originalPrice}
                                        </span>
                                        <span className="text-green-600 text-sm">
                                          {100}% off
                                        </span>
                                      </>
                                    }
                                  </div>
                                </div>
                              }
                            </div>

                            <div className="mt-4 sm:mt-0 flex items-center mr-4 pr-4">
                              <div className="flex items-center border rounded-md">
                                <button
                                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md disabled:opacity-50"
                                  disabled={true}
                                >
                                  <ChevronLeft size={16} />
                                </button>
                                <span className="px-3 py-1 border-x">
                                  {item.quantity}
                                </span>
                                <button
                                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md disabled:opacity-50"
                                  disabled={true}
                                >
                                  <ChevronRight size={16} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
              <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-4">
                <div className="flex items-center">
                  <ShoppingCart size={20} className="mr-2 text-blue-600" />
                  <div className="text-2xl font-semibold pl-0 p-4">
                    Products
                  </div>
                </div>
                {cartItems.map((item) => {
                  if (item?.product?.isActive === true) {
                    const product = item.product;
                    // Use optional chaining and nullish coalescing for safe property access
                    const originalPrice = product?.price ?? 0;
                    const discountedPrice =
                      product?.discountedAmount ?? originalPrice;
                    const discountPercentage =
                      originalPrice > 0
                        ? Math.round(
                            ((originalPrice - discountedPrice) /
                              originalPrice) *
                              100
                          )
                        : 0;

                    // Calculate GST for this product
                    const cgst = parseFloat(product?.cgst?.$numberDecimal || 0);
                    const sgst = parseFloat(product?.sgst?.$numberDecimal || 0);
                    const igst = parseFloat(product?.igst?.$numberDecimal || 0);
                    const totalGst = cgst + sgst + igst;
                    {
                      /* const gstAmount = (discountedPrice * totalGst / 100) * item.quantity; */
                    }
                    const gstAmountperItem = (discountedPrice * totalGst) / 100;

                    return (
                      <div
                        key={item._id}
                        className="p-4 border-b last:border-b-0 flex flex-col sm:flex-row gap-4"
                      >
                        {/* Product Image */}
                        <div className="sm:w-24 h-24 flex-shrink-0">
                          <img
                            src={
                              product?.productImages?.[0] ||
                              "https://via.placeholder.com/96"
                            }
                            alt={product?.productName || "Product"}
                            className="w-full h-full object-contain rounded-md cursor-pointer"
                            onClick={() => navigate(`/product/${product?._id}`)}
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-grow">
                          <div className="flex flex-col md:flex-row md:justify-between gap-4">
                            <div>
                              <h3
                                className="font-medium text-lg cursor-pointer hover:text-secondColor"
                                onClick={() =>
                                  navigate(`/product/${product?._id}`)
                                }
                              >
                                {product?.productName}
                              </h3>

                              {/* Only show weight if available */}
                              {product?.weight && (
                                <p className="text-sm text-gray-500 mt-1">
                                  Net Qty: {product.weight}
                                </p>
                              )}

                              {/* Only show price section if prices are available */}
                              {(originalPrice > 0 || discountedPrice > 0) && (
                                <div className="flex flex-col mt-2">
                                  <div className="flex items-center">
                                    <span className="font-medium mr-2">
                                      ₹{discountedPrice}
                                    </span>
                                    {discountPercentage > 0 && (
                                      <>
                                        <span className="text-gray-500 text-sm line-through mr-2">
                                          ₹{originalPrice}
                                        </span>
                                        <span className="text-green-600 text-sm">
                                          {discountPercentage}% off
                                        </span>
                                      </>
                                    )}
                                  </div>
                                  {/* GST information */}
                                  {totalGst > 0 && (
                                    <div className="text-xs text-gray-500 mt-1">
                                      GST ₹{gstAmountperItem} ({totalGst}%)
                                    </div>
                                  )}

                                  {product?.otherCharges &&
                                    parseFloat(
                                      product?.otherCharges?.$numberDecimal || 0
                                    ) > 0 && (
                                      <div className="text-xs text-gray-500 mt-1">
                                        Other Charges&nbsp;
                                        {product?.otherChargesType ===
                                        "amount" ? (
                                          <>
                                            ₹
                                            {product?.otherCharges
                                              ?.$numberDecimal || 0}
                                          </>
                                        ) : product?.otherChargesType ===
                                          "percentage" ? (
                                          <>
                                            {product?.otherCharges
                                              ?.$numberDecimal || 0}
                                            %
                                          </>
                                        ) : null}
                                      </div>
                                    )}
                                </div>
                              )}
                            </div>

                            {/* Quantity controls */}
                            <div className="mt-4 sm:mt-0 flex items-center">
                              <div className="flex items-center border rounded-md">
                                <button
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      item._id,
                                      product?._id,
                                      item.quantity,
                                      "decrease"
                                    )
                                  }
                                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md disabled:opacity-50"
                                  disabled={
                                    processingItemId === item._id ||
                                    item.quantity <= 1
                                  }
                                >
                                  <ChevronLeft size={16} />
                                </button>
                                <span className="px-3 py-1 border-x">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    handleUpdateQuantity(
                                      item._id,
                                      product?._id,
                                      item.quantity,
                                      "increase"
                                    )
                                  }
                                  className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md disabled:opacity-50"
                                  disabled={processingItemId === item._id}
                                >
                                  <ChevronRight size={16} />
                                </button>
                              </div>

                              <button
                                onClick={() => handleRemoveItem(item._id)}
                                className="ml-4 text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50"
                                disabled={processingItemId === item._id}
                              >
                                {processingItemId === item._id ? (
                                  <Loader2 size={18} className="animate-spin" />
                                ) : (
                                  <Trash2 size={18} />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  // Get the product object consistently
                })}
              </div>

              {/* Cart Actions */}
              <div className="flex justify-between items-center">
                <button
                  onClick={continueShopping}
                  className="flex items-center gap-2 text-secondColor hover:underline"
                >
                  <ChevronLeft size={16} />
                  Continue Shopping
                </button>

                <button
                  onClick={handleClearCart}
                  className="flex items-center gap-2 text-red-500 hover:text-red-700"
                  disabled={isLoading}
                >
                  <Trash2 size={16} />
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3 w-full">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-6">
              {/* Subtotal section */}
              <div className="flex justify-between pb-3 border-b">
                <span className="text-gray-600">
                  Subtotal ({cartSummary.itemCount} items)
                </span>
                <span>₹{cartSummary.subtotal.toFixed(2)}</span>
              </div>

              {/* GST Display */}
              <div className="flex justify-between pb-3 border-b">
                <span className="text-gray-600">GST</span>
                <span>₹{cartSummary.gstAmount.toFixed(2)}</span>
              </div>

              {/* Other Charges */}
              <div className="flex justify-between pb-3 border-b">
                <span className="text-gray-600">Other Charges</span>
                <span>₹{cartSummary.otherCharges}</span>
              </div>

              {/* Coupon Discount - Modified to handle the layout better */}
              {appliedCoupon && (
                <div className="flex justify-between items-center pb-3 border-b text-green-600">
                  <div className="flex items-center gap-1">
                    <Tag size={14} />
                    <span>Coupon: {appliedCoupon.code}</span>
                  </div>
                  <div className="flex items-center">
                    <span>-₹{cartSummary.discount.toFixed(2)}</span>
                    <button
                      onClick={removeCoupon}
                      className="ml-2 text-xs text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* Total Amount */}
              <div className="flex justify-between font-bold text-lg">
                <span>Total Amount</span>
                <span>₹{cartSummary.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Coupon Code Section */}
            {!appliedCoupon && !userProfile?.isAlreadyCouponUsed && (
              <div className="mb-4">
                <div className="flex mb-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-grow p-2 border rounded-l-lg focus:outline-none focus:ring-1 focus:ring-secondColor"
                  />
                  <button
                    onClick={applyCoupon}
                    disabled={couponLoading || !couponCode.trim()}
                    className="bg-secondColor text-white px-4 py-2 rounded-r-lg disabled:opacity-50 flex items-center justify-center min-w-[60px]"
                  >
                    {couponLoading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      "Apply"
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              disabled={cartItems.length === 0 || isLoading}
              className="w-full bg-[#182134] text-white py-3 rounded-lg font-medium hover:bg-secondColor transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
