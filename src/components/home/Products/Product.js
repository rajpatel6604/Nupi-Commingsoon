import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  deleteItem,
  decreaseQuantity,
  increaseQuantity,
  updateCartItemQuantity,
} from "../../../redux/hejalSlice";
import ApiService from "../../../service/ApiService";
import toast from "react-hot-toast";
import { apiPaths } from "../../../service/apiPaths";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Loader,
  Package,
  ShoppingCart,
} from "lucide-react";

const Product = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.hejal.isLoggedIn);
  // Cart products array
  const products = useSelector((store) => store.hejal.products);
  const [selectedWeight, setSelectedWeight] = useState("");
  const [originalPrice, setOriginalPrice] = useState(0);
  const [sellingPrice, setSellingPrice] = useState(0);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [cartId, setCartId] = useState(null);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (product && Array.isArray(products)) {
      // Check if product exists in cart
      const productInCart = products.some(
        (obj) =>
          obj?.product?._id === product?._id ||
          obj?.productId?._id === product?._id
      );

      setIsAddedToCart(productInCart);

      // If product is in cart, get its cartId
      if (productInCart) {
        const cartItem = products.find(
          (obj) =>
            obj?.product?._id === product?._id ||
            obj?.productId?._id === product?._id
        );
        setCartId(cartItem?.cartId || cartItem?._id);
      }
    }

    // Reset image index when product changes
    setCurrentImageIndex(0);

    // Handle single weight/price structure (from API)
    if (product?.weight && product?.price) {
      setSelectedWeight(product.weight);
      // Set original price from the product
      setOriginalPrice(product.price);
      // Check if discounted amount exists for this product
      if (product?.discountedAmount && Number(product.discountedAmount) > 0) {
        setSellingPrice(Number(product.discountedAmount));
        // Calculate discount percentage
        if (product.price > 0) {
          const discountPercent = Math.round(
            ((product.price - Number(product.discountedAmount)) /
              product.price) *
              100
          );
          setDiscountPercentage(discountPercent);
        }
      } else {
        setSellingPrice(product.price);
        setDiscountPercentage(0);
      }
    } else {
      setSelectedWeight("");
      setOriginalPrice(0);
      setSellingPrice(0);
      setDiscountPercentage(0);
    }
  }, [product, products]);

  // Functions to handle image navigation
  const nextImage = (e) => {
    e.stopPropagation(); // Prevent event bubbling up to parent onClick
    if (product.productImages && product.productImages.length > 0) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === product.productImages.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  const prevImage = (e) => {
    e.stopPropagation(); // Prevent event bubbling up to parent onClick
    if (product.productImages && product.productImages.length > 0) {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? product.productImages.length - 1 : prevIndex - 1
      );
    }
  };

  const handleProductDetails = (product) => {
    navigate(`/product/${product._id}`, {
      state: {
        item: product,
        productId: product._id,
      },
    });
  };

  const addProductToCart = async (product) => {
    if (product.isOutOfStock) {
      toast.error("This product is currently out of stock");
      return;
    }
    if (!isLoggedIn) {
      toast.error("Please Log In");
      navigate("/signin");
      return;
    }

    setIsLoading(true);
    try {
      const response = await ApiService({
        method: "POST",
        endpoint: apiPaths.addToCart,
        data: {
          productId: product._id,
          quantity: 1,
        },
      });

      // Handle limited stock case
      if (response.data?.message?.includes("only add")) {
        toast.success(response.data.message);
      } else {
        toast.success("Product added to cart successfully!");
      }

      // Get cart ID from response
      const newCartId = response.data?.cart?._id || response.data?._id;

      // Determine actual quantity added (in case of limited stock)
      const actualQuantity = response.data?.cart?.quantity || 1;

      // Store the cartId in the Redux store along with the product
      dispatch(
        addToCart({
          quantity: actualQuantity,
          product: product,
          productId: product._id,
          cartId: newCartId,
        })
      );

      // Also update local state
      setCartId(newCartId);
      setIsAddedToCart(true);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to add product to cart";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const removeProductFromCart = async (productId) => {
    if (!cartId) {
      console.error("No cart ID found for this product");
      return;
    }
    setIsLoading(true);
    try {
      await ApiService({
        method: "DELETE",
        endpoint: `${apiPaths.removeFromCart}/${cartId}`,
        // data: { cartId },
      });

      dispatch(deleteItem({ productId, cartId }));
      setCartId(null);
      setIsAddedToCart(false);
      toast.success("Product removed from cart");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to remove product";
      toast.error(errorMessage);
      console.error("Error removing from cart:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuantityChange = async (productId, newQuantity, action) => {
    if (newQuantity < 1 || isLoading) return;

    // Find the product in Redux store to get its cartId
    const productInCart = products.find(
      (item) =>
        item?.product?._id === productId || item?.productId?._id === productId
    );

    const itemCartId = productInCart?.cartId || cartId;

    if (!itemCartId) {
      console.error("No cart ID found for this product");
      return;
    }

    setIsLoading(true);
    try {
      const response = await ApiService({
        method: "PUT",
        endpoint: `${apiPaths.updateQuantity}/${itemCartId}`,
        data: {
          quantity: action === "increase" ? 1 : -1, // Send relative change instead of absolute quantity
        },
      });

      // Handle various API response cases
      if (response.data?.success === false) {
        // Case where we cannot update quantity due to stock limits
        toast.error(response.data.message);
      } else if (response.data?.message?.includes("stock")) {
        // Limited stock warning but still updated
        toast.warning(response.data.message);

        // For this case, we need to update with the actual quantity from the server
        if (response.data?.data?.cartUpdated) {
          // Get the actual quantity from the API response if available
          const actualQuantity = response.data?.cart?.quantity;
          if (actualQuantity) {
            dispatch(
              updateCartItemQuantity({
                cartId: itemCartId,
                quantity: actualQuantity,
              })
            );
          } else if (action === "increase") {
            dispatch(increaseQuantity({ _id: productId }));
          } else if (action === "decrease") {
            dispatch(decreaseQuantity({ _id: productId }));
          }
        }
      } else {
        // Standard success case
        if (action === "increase") {
          dispatch(increaseQuantity({ _id: productId }));
        } else if (action === "decrease") {
          dispatch(decreaseQuantity({ _id: productId }));
        }
        toast.success("Quantity updated successfully");
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Failed to update quantity";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const getQuantity = (productId) => {
    if (!products || !Array.isArray(products)) return 1;

    const product = products.find(
      (item) =>
        item?.product?._id === productId ||
        item?.productId?._id === productId ||
        item?._id === productId
    );

    return product?.quantity || 1;
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  const getRatingColor = (rating) => {
    if (rating >= 4) return "bg-green-500";
    if (rating >= 3) return "bg-yellow-500";
    return "bg-red-500";
  };

  // Get current product image or default
  const currentImage =
    product.productImages && product.productImages.length > 0
      ? product.productImages[currentImageIndex]
      : "No image available"; // Default image

  // Check if we have multiple images
  const hasMultipleImages =
    product.productImages && product.productImages.length > 1;
  return (
    <div className="flex gap-4">
      <div className="w-full bg-[#fff] border p-4 rounded-lg shadow-md mx-auto">
        <div
          className="cursor-pointer"
          onClick={() => handleProductDetails(product)}
        >
          <div className=" relative">
            <div className="relative h-[180px] w-full flex items-center justify-center">
              <img
                src={currentImage}
                alt={product.productName || "Product"}
                className="object-contain mx-auto h-[180px] max-w-full rounded-lg"
              />

              {/* Image navigation arrows - only show if multiple images */}
              {hasMultipleImages && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-0 bg-white bg-opacity-50 rounded-full p-1 hover:bg-opacity-80 text-gray-800"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-0 bg-white bg-opacity-50 rounded-full p-1 hover:bg-opacity-80 text-gray-800"
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* Image indicator dots - only show if multiple images */}
            {hasMultipleImages && (
              <div className="flex justify-center mt-2 gap-1">
                {product.productImages.map((_, idx) => (
                  <span
                    key={idx}
                    className={`inline-block w-2 h-2 rounded-full ${
                      idx === currentImageIndex
                        ? "bg-secondColor"
                        : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
          <h2 className="font-semibold mt-2 h-[80px] line-clamp-23">
            {product.productName || "Product Name"}
          </h2>
        </div>

        {/* Improved price display section */}
        <div className="mt-2">
          {discountPercentage > 0 ? (
            <div className="flex flex-wrap items-center">
              <span className="text-[#000] text-lg font-medium mr-2">
                ₹{sellingPrice}
              </span>
              <span className="text-gray-500 text-sm line-through">
                ₹{originalPrice}
              </span>
              <span className="text-green-600 text-sm font-medium ml-2">
                {discountPercentage}% off
              </span>
            </div>
          ) : (
            <div className="flex items-center">
              <span className="text-[#000] text-lg font-medium">
                ₹{sellingPrice}
              </span>
            </div>
          )}
        </div>

        <div className="mt-2 flex justify-between">
          <div>
            <label className="block text-sm font-medium">
              Net Qty: {selectedWeight}
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pt-2">
          <div className="flex items-center mt-2">
            <button
              onClick={() =>
                handleQuantityChange(
                  product._id,
                  getQuantity(product._id) - 1,
                  "decrease"
                )
              }
              className={`px-3 border rounded-l ${
                isAddedToCart
                  ? "bg-[#f4f4f4]"
                  : "bg-gray-200 cursor-not-allowed"
              }`}
              disabled={
                isLoading || !isAddedToCart || getQuantity(product._id) <= 1
              }
            >
              -
            </button>
            <span className="px-3 border-t border-b">
              {getQuantity(product._id)}
            </span>
            <button
              onClick={() =>
                handleQuantityChange(
                  product._id,
                  getQuantity(product._id) + 1,
                  "increase"
                )
              }
              className={`px-3 border rounded-r ${
                isAddedToCart
                  ? "bg-[#f4f4f4]"
                  : "bg-gray-200 cursor-not-allowed"
              }`}
              disabled={isLoading || !isAddedToCart}
            >
              +
            </button>
          </div>
          {product.avgRating > 0 ? (
            <div className="flex items-center">
              <span
                className={`px-2 py-1 rounded text-sm font-medium flex items-center text-white ${getRatingColor(
                  product.avgRating
                )}`}
              >
                {product.avgRating.toFixed(1)}
                <Star size={14} className="ml-1" />
              </span>
              <span className="text-sm text-gray-500 ml-2">
                ({product.ratings?.length || 0})
              </span>
            </div>
          ) : (
            <span className="text-sm text-gray-500"></span>
          )}
        </div>
        <button
          onClick={() =>
            isAddedToCart
              ? removeProductFromCart(product._id)
              : addProductToCart(product)
          }
          className={`w-full mt-2 ${
            product.isOutOfStock
              ? "bg-gray-400"
              : "bg-[#182134] hover:bg-secondColor"
          } text-white font-medium py-2 rounded flex justify-center items-center gap-2 ${
            isLoading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={isLoading || product.isOutOfStock}
        >
          {isLoading ? (
            <>
              <Loader size={16} className="animate-spin" />
              <span>Processing...</span>
            </>
          ) : isAddedToCart ? (
            "Remove Product"
          ) : product.isOutOfStock ? (
            <>
              <Package size={20} />
              <span>Out of Stock</span>
            </>
          ) : (
            <>
              <ShoppingCart size={20} />
              <span>Add To Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Product;
