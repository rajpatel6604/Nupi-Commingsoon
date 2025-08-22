import React, { useCallback, useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  addToCart,
  deleteItem,
  decreaseQuantity,
  increaseQuantity,
} from "../../redux/hejalSlice";
import toast from "react-hot-toast";
import { apiPaths } from "../../service/apiPaths";
import ApiService from "../../service/ApiService";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  Truck,
  Package,
  ArrowLeft,
  ChevronRight,
  Heart,
  Share,
  ShoppingCart,
  Check,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { CheckCircle } from "../../assets/images";
// import RatingsAndReviews from "../Ratings&Reviews/RatingsAndReviews";
import { ToggleWishlist, removeFromWishlist } from "../../redux/wishlistSlice";
import LinkedProducts from "../../components/LinkedProduct/LinkedProduct";

const ProductDetails = () => {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState("");
  const [selectedWeight, setSelectedWeight] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [isFavorite, setIsFavorite] = useState(false);
  const [showZoom, setShowZoom] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef(null);
  const cartProducts = useSelector((store) => store.hejal.products);
  const isLoggedIn = useSelector((state) => state.hejal.isLoggedIn);
  const [cartId, setCartId] = useState(null);
  const wishlist = useSelector((state) => state.wishlist.wishlistItems);

  const updateProductView = async () => {
    try {
      await ApiService({
        method: "PUT",
        endpoint: `${apiPaths.updateProductView}/${productId}`,
      });
    } catch (err) {
      console.error("Error updating product view:", err);
    }
  };
  // Fetch product details
  const fetchProduct = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await ApiService({
        method: "GET",
        endpoint: `${apiPaths.getProducts}/${productId}`,
      });
      // Handle the nested data structure from the API
      if (response.success && response.data) {
        const productData = response.data;
        setProduct(productData);
        // Set default weight and price
        if (productData.weight && productData.price.length > 0) {
          setSelectedWeight(productData.weight[0].weight);
          setPrice(productData.price[0].price);
        } else {
          // Fallback to product price if weightPrice not available
          setPrice(productData.price || 0);
        }

        // Set the first image as active
        if (productData.productImages && productData.productImages.length > 0) {
          setActiveImg(productData.productImages[0]);
        }
      } else {
        toast.error("Product not found");
      }
    } catch (err) {
      toast.error("Error while fetching product details");
      console.error("Error fetching product:", err);
    } finally {
      setIsLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
    updateProductView();
  }, [fetchProduct, productId]);

  // Function to handle active image change
  const handleImageActive = (img) => {
    setActiveImg(img);
  };

  // Check if product is in cart
  const cartContainsProduct = useCallback(() => {
    if (!product || !cartProducts) return false;

    const exists = cartProducts.some(
      (item) => item?.productId?._id === product._id
    );
    return exists;
  }, [cartProducts, product]);

  // Get quantity of product in cart
  const getQuantity = useCallback(() => {
    if (!product || !cartProducts) return 1;

    const cartItem = cartProducts.find(
      (item) =>
        item?.productId?._id === product._id &&
        item.quantity === quantity &&
        item
    );
    return cartItem ? cartItem.quantity : 1;
  }, [cartProducts, product, selectedWeight]);

  // Update local quantity
  useEffect(() => {
    if (cartContainsProduct()) {
      setQuantity(getQuantity());
    } else {
      setQuantity(1);
    }
  }, [cartContainsProduct, getQuantity, selectedWeight]);

  // Add product to cart
  const addProductToCart = async () => {
    if (!isLoggedIn) {
      toast.error("Please Log In");
      navigate("/signin");
      return;
    }

    if (!product) return;

    if (product.isOutOfStock) {
      toast.error("This product is currently out of stock");
      return;
    }

    setIsLoading(true);
    try {
      const response = await ApiService({
        method: "POST",
        endpoint: apiPaths.addToCart,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          productId: productId,
          quantity: Number(quantity),
        },
      });

      if (response.success) {
        dispatch(
          addToCart({
            productId: product,
            quantity,
          })
        );
        toast.success("Product added to cart successfully!");
      } else {
        toast.error(response.message || "Failed to add product to cart");
      }
    } catch (err) {
      toast.error("Failed to add product to cart");
      console.error("Error adding to cart:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // 7. Remove product from cart
  const removeProductFromCart = async () => {
    if (!product) return;

    setIsLoading(true);
    try {
      await ApiService({
        method: "DELETE",
        endpoint: `${apiPaths.removeFromCart}/${cartId}`,
        // data: { cartId: cartId },
      });

      dispatch(
        deleteItem({
          cartId: cartId,
        })
      );

      toast.success("Product removed from cart");
    } catch (err) {
      toast.error("Failed to remove product");
      console.error("Error removing from cart:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // 8. Update quantity in cart
  const handleQuantityChange = async (action) => {
    if (isLoading || !product) return;

    let newQuantity = quantity;

    if (action === "increase") {
      newQuantity += 1;
    } else if (action === "decrease") {
      if (newQuantity <= 1) return; // Don't go below 1
      newQuantity -= 1;
    }

    setQuantity(newQuantity);

    if (!cartContainsProduct()) return; // Only update server if in cart

    setIsLoading(true);
    try {
      await ApiService({
        method: "PUT",
        endpoint: `${apiPaths.updateQuantity}/${cartId}`,
        data: {
          quantity: newQuantity,
        },
      });

      if (action === "increase") {
        dispatch(increaseQuantity({ _id: product._id }));
      } else if (action === "decrease") {
        dispatch(decreaseQuantity({ _id: product._id }));
      }
    } catch (err) {
      toast.error("Failed to update quantity");
      console.error("Error updating quantity:", err);
      // Revert local quantity on failure
      setQuantity(getQuantity());
    } finally {
      setIsLoading(false);
    }
  };
  // Handle image zoom
  const handleMouseMove = (e) => {
    if (!imageRef.current || !showZoom) return;

    const { left, top, width, height } =
      imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomPosition({ x, y });
  };

  const toggleFavorite = async () => {
    if (!isLoggedIn) {
      toast.error("Please Log In");
      navigate("/signin");
      return;
    }
    console.log("product details", product);
    dispatch(ToggleWishlist(product));
    try {
      const response = ApiService({
        method: "POST",
        endpoint: apiPaths.wishlist,
        data: {
          productId: product._id,
        },
      });
      if (response.success) {
        toast.success(response.success);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const isFavorite =
      Array.isArray(wishlist) &&
      wishlist?.find((item) => item._id === product?._id);
    if (isFavorite) {
      setIsFavorite(true);
    } else {
      setIsFavorite(false);
    }
    // setIsFavorite(isFavorite)
    console.log("final wishlist", wishlist);
  }, [wishlist, product]);
  // Share product
  const shareProduct = () => {
    if (navigator.share) {
      navigator
        .share({
          title: product?.productName,
          text: product?.description,
          url: window.location.href,
        })
        .catch((error) => console.error("Error sharing:", error));
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  // Loading state
  if (isLoading && !product) {
    return (
      <div className="w-full min-h-[70vh] max-w-7xl mx-auto px-4 py-10 flex flex-col justify-center items-center">
        <Loader2 className="h-12 w-12 animate-spin text-[#182134] mb-4" />
        <p className="text-xl">Loading product details...</p>
      </div>
    );
  }

  // Error state
  if (!product) {
    return (
      <div className="w-full min-h-[70vh] max-w-7xl mx-auto px-4 py-10 flex flex-col justify-center items-center">
        <div className="text-green-500 mb-4">
          <Package className="h-16 w-16 mx-auto" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
        <p className="text-gray-600 mb-6">
          The product you're looking for might be unavailable or doesn't exist.
        </p>
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 px-6 py-3 bg-primeColor text-white rounded-full hover:bg-opacity-90 transition-all"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>
      </div>
    );
  }

  // Calculate discount percentage
  const discountPercentage =
    product.price && product.discountedAmount
      ? Math.round(
          ((product.price - product.discountedAmount) / product.price) * 100
        )
      : 0;

  return (
    <div className="w-full mx-auto bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center text-sm text-gray-500">
            <span
              className="hover:text-[#182134] cursor-pointer"
              onClick={() => navigate("/")}
            >
              Home
            </span>
            <ChevronRight size={14} className="mx-2" />
            <span
              className="hover:text-[#182134] cursor-pointer"
              // onClick={() =>
              //   navigate(`/category/${product.productCategory?._id}`)
              // }
            >
              {product.productCategory?.categoryName || "Category"}
            </span>
            <ChevronRight size={14} className="mx-2" />
            <span className="text-secondColor font-medium ">
              {product.productName}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="w-full grid grid-cols-12 gap-8 pt-10">
          {/* Left Section: Images */}
          <div className="xl:col-span-6 lg:col-span-6 md:col-span-12 col-span-12">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              {/* Main Image */}
              <motion.div
                className="relative overflow-hidden rounded-lg mb-4 bg-white flex items-center justify-center"
                style={{ height: "400px" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="relative h-full w-full flex items-center justify-center"
                  onMouseEnter={() => setShowZoom(true)}
                  onMouseLeave={() => setShowZoom(false)}
                  onMouseMove={handleMouseMove}
                  ref={imageRef}
                >
                  <img
                    className="h-full w-full object-contain"
                    src={activeImg}
                    alt={product.productName || "Product image"}
                  />

                  {/* Zoom overlay */}
                  {showZoom && (
                    <div
                      className="absolute inset-0 bg-no-repeat pointer-events-none"
                      style={{
                        backgroundImage: `url(${activeImg})`,
                        backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                        backgroundSize: "200%",
                      }}
                    />
                  )}
                </div>

                {/* Action buttons overlay */}
                <div className="absolute top-4 right-4 flex flex-col gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleFavorite}
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
                      isFavorite
                        ? "bg-red-500 text-white"
                        : "bg-white text-gray-700"
                    }`}
                  >
                    <Heart size={18} fill={isFavorite ? "white" : "none"} />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={shareProduct}
                    className="w-10 h-10 rounded-full bg-white text-gray-700 flex items-center justify-center shadow-md"
                  >
                    <Share size={18} />
                  </motion.button>
                </div>

                {/* Discount badge */}
                {discountPercentage > 0 && (
                  <div className="absolute top-1 left-1 bg-green-500 text-white px-3 py-1 text-sm font-bold">
                    {discountPercentage}% OFF
                  </div>
                )}
              </motion.div>

              {/* Thumbnails */}
              <div className="flex flex-wrap gap-3 justify-center">
                <AnimatePresence>
                  {product?.productImages?.map(
                    (img, i) =>
                      img && (
                        <motion.button
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.1 }}
                          onClick={() => handleImageActive(img)}
                          className={`border h-[70px] w-[70px] p-1 overflow-hidden rounded-lg ${
                            img === activeImg
                              ? "ring-2 ring-secondColor border-transparent"
                              : "border-gray-200 hover:border-gray-300"
                          } transition-all duration-200`}
                        >
                          <img
                            src={img}
                            alt={`${product.productName} thumbnail ${i + 1}`}
                            className="h-full w-full object-contain"
                          />
                        </motion.button>
                      )
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Section: Product Info */}
          <div className="h-full w-full xl:col-span-6 lg:col-span-6 md:col-span-12 col-span-12">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              {/* Product Title & Rating */}
              <div className="pb-4">
                <h1 className="text-xl md:text-3xl font-bold mb-2">
                  {product.productName}
                </h1>

                <div className="flex items-center gap-3 mb-2">
                  {/* {product.avgRating > 0 ? (
                    <div className="flex items-center">
                      <span
                        className={`px-2 py-1 rounded text-sm font-medium flex items-center text-white
                          ${
                            product.avgRating >= 4
                              ? "bg-green-500"
                              : product.avgRating >= 3
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          }
                        `}
                      >
                        {product.avgRating.toFixed(1)}
                        <Star size={14} className="ml-1" />
                      </span>
                      <span className="text-sm text-gray-500 ml-2">
                        ({product.ratings?.length || 0})
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center text-gray-500  px-3 py-1 rounded text-sm">
                      <Star size={14} className="mr-1 text-gray-400" /> 0
                    </div>
                  )} */}
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600 capitalize">
                      <span className="font-medium">Brand :</span> Hejal
                    </span>
                  </div>
                  {product.productCategory && (
                    <div className="flex items-center">
                      <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                      <span className="text-sm text-gray-600 ml-2 capitalize">
                        {product.productCategory.categoryName}
                      </span>
                    </div>
                  )}
                </div>

                {/* Brand */}
                {product.highlights?.some((h) => h[0] === "brand") && (
                  <div className="text-sm text-gray-600">
                    Brand :&nbsp;
                    <span className="font-medium">
                      {product.highlights.find((h) => h[0] === "brand")[1]}
                    </span>
                  </div>
                )}
                <div className="text-sm text-gray-600">
                  Net Qty :&nbsp;
                  <span className="font-medium">{product.weight}</span>
                </div>
              </div>

              {/* Price Section */}
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <h2 className="text-xl md:text-3xl font-regular text-black">
                    ₹{product.discountedAmount || product.price}
                  </h2>
                  {product.discountedAmount && (
                    <>
                      <p className="text-lg text-gray-400 line-through">
                        ₹{product.price}
                      </p>
                      <p className="text-green-500 font-medium text-lg">
                        {discountPercentage}% off
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Qty</label>
                <div className="flex items-center">
                  <button
                    onClick={() => handleQuantityChange("decrease")}
                    className={`w-10 h-10 flex items-center justify-center rounded-l border-y border-l ${
                      quantity <= 1
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                    }`}
                    disabled={isLoading || quantity <= 1}
                  >
                    -
                  </button>
                  <div className="w-16 h-10 flex items-center justify-center border-y text-center">
                    {quantity}
                  </div>
                  <button
                    onClick={() => handleQuantityChange("increase")}
                    className="w-10 h-10 flex items-center justify-center rounded-r border-y border-r bg-gray-50 text-gray-700 hover:bg-gray-100"
                    disabled={isLoading}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    cartContainsProduct()
                      ? removeProductFromCart()
                      : addProductToCart()
                  }
                  className={`w-full py-3 px-6 rounded-lg font-medium text-white flex items-center justify-center gap-2 ${
                    product.isOutOfStock
                      ? "bg-gray-400 cursor-not-allowed"
                      : cartContainsProduct()
                      ? "bg-[#182134] hover:bg-secondColor"
                      : "bg-[#182134] hover:bg-secondColor"
                  } transition-colors`}
                  disabled={isLoading || product.isOutOfStock}
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : product.isOutOfStock ? (
                    <>
                      <Package size={20} />
                      <span>Out of Stock</span>
                    </>
                  ) : cartContainsProduct() ? (
                    <>
                      <Check size={20} />
                      <span>Remove from Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={20} />
                      <span>Add to Cart</span>
                    </>
                  )}
                </motion.button>

                <button
                  onClick={toggleFavorite}
                  className={`w-full py-3 px-6 rounded-lg font-medium border flex items-center justify-center gap-2 ${
                    isFavorite
                      ? "bg-red-50 text-red-500 border-red-200"
                      : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <Heart
                    size={20}
                    fill={isFavorite ? "currentColor" : "none"}
                  />
                  <span>
                    {isFavorite ? "Saved to Favorites" : "Save to Favorites"}
                  </span>
                </button>
              </div>
              {/* Product Benefits */}
              <div className="bg-white p-2  mt-3">
                <h3 className="font-medium text-lg mb-4">Why Shop With Us</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="text-green mt-1">
                      <Truck size={20} />
                    </div>
                    <div>
                      <h4 className="font-medium">Fast Delivery</h4>
                      <p className="text-sm text-gray-500">
                        Speed you can count on.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-secondColor mt-1">
                      <ShieldCheck size={20} color="black" />
                    </div>
                    <div>
                      <h4 className="font-medium">Quality Guarantee</h4>
                      <p className="text-sm text-gray-500">
                        100% original products
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details Tabs */}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm mt-6 mb-6 overflow-hidden">
          <div className="border-b flex">
            {["description", "highlights", "information"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 font-medium text-sm capitalize relative ${
                  activeTab === tab
                    ? "text-[#182134]"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondColor"
                    layoutId="activeTab"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === "description" && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h3 className="font-medium text-lg mb-3">
                    Product Description
                  </h3>
                  <p className="text-gray-600">{product.description}</p>
                </motion.div>
              )}

              {activeTab === "highlights" && (
                <motion.div
                  key="highlights"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h3 className="font-medium text-lg mb-3">
                    Product Highlights
                  </h3>
                  {product.highlights && product.highlights.length > 0 ? (
                    <ul className="space-y-3">
                      {product.highlights.map((highlight, index) => (
                        <li key={index} className="flex gap-3">
                          <div className="text-secondColor mt-1">
                            <CheckCircle size={16} />
                          </div>
                          <div>
                            <span className="font-medium capitalize">
                              {highlight[0]}:{" "}
                            </span>
                            <span className="text-gray-600">
                              {highlight[1]}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500">
                      No highlights available for this product.
                    </p>
                  )}
                </motion.div>
              )}

              {activeTab === "information" && (
                <motion.div
                  key="information"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h3 className="font-medium text-lg mb-3">
                    Additional Information
                  </h3>
                  {product.information && product.information.length > 0 ? (
                    <div className="space-y-4">
                      {product.information.map((info) => (
                        <div
                          key={info._id}
                          className="bg-gray-50 p-4 rounded-lg"
                        >
                          <h4 className="font-medium capitalize mb-2">
                            {info.title}
                          </h4>
                          {info.information.map((text, idx) => (
                            <p key={idx} className="text-sm text-gray-600 mb-1">
                              {text}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">
                      No additional information available.
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* linked / related product */}
        {
          product.linkedProducts && product.linkedProducts.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm mt-6 mb-6 p-6">
            <LinkedProducts products={product.linkedProducts} />
          </div>
          )
        }
        {/* <div className="pb-10">
          <RatingsAndReviews
            productId={productId}
            productavgRating={product.avgRating}
            isUserPurchased={product.isUserPurchased}
            isAlreadyRated={product.isAlredyReated}
          />
        </div> */}
      </div>
    </div>
  );
};

export default ProductDetails;
