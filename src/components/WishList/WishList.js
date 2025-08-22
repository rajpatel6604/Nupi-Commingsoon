import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Rating } from 'react-simple-star-rating';
import { Heart, Trash2, ShoppingCart, ChevronRight, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ToggleWishlist } from '../../redux/wishlistSlice';
import toast from 'react-hot-toast';
import ApiService from '../../service/ApiService';
import { apiPaths } from '../../service/apiPaths';

const WishList = () => {
    const wishlist = useSelector((state) => state.wishlist.wishlistItems);
    const isLoggedIn = useSelector((state) => state.hejal.isLoggedIn);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const toggleFavorite = async (product) => {
        if (!isLoggedIn) {
            toast.error("Please Log In");
            navigate("/signin");
            return;
        }
        console.log("product details", product)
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


    function discountPercentage(product) {
        return product.price && product.discountedAmount ? Math.round(((product.price - product.discountedAmount) / product.price) * 100) : 0;
    }

    return (
        <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Animated Header */}
                <motion.div
                    className="relative mb-12 overflow-hidden"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="absolute inset-0 bg-indigo-600 rounded-xl opacity-10" />

                    <div className="relative py-8 px-6 md:px-10">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                            <div className="flex items-center">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.4 }}
                                    className="bg-indigo-100 p-3 rounded-full mr-4"
                                >
                                    <Heart className="h-6 w-6 text-indigo-600" />
                                </motion.div>

                                <div>
                                    <h1 className="md:text-3xl text-xl font-bold text-gray-800 mb-1">My Wishlist</h1>
                                    <div className="flex items-center text-gray-500 md:text-xl text-sm ">
                                        <span>Home</span>
                                        <ChevronRight className="h-4 w-4 mx-2" />
                                        <span className="text-indigo-600 font-medium">Wishlist</span>
                                    </div>
                                </div>
                            </div>

                            <motion.div
                                className="mt-4 sm:mt-0 bg-white shadow-sm rounded-full px-5 py-2 flex items-center"
                                initial={{ x: 20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.5, duration: 0.4 }}
                            >
                                <Package className="h-5 w-5 text-indigo-500 mr-2" />
                                <span className="text-sm font-medium text-gray-700">
                                    {wishlist?.length || 0} items
                                </span>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {wishlist?.length === 0 ? (
                    <motion.div
                        className="bg-white rounded-xl shadow-sm p-12 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.div
                            className="flex justify-center mb-6"
                            initial={{ scale: 0.5 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <Heart className="h-20 w-20 text-gray-200" />
                        </motion.div>
                        <h2 className="text-2xl font-medium text-gray-700 mb-3">Your wishlist is empty</h2>
                        <p className="text-gray-500 max-w-md mx-auto mb-8">Items added to your wishlist will appear here. Find something you love and add it to your collection!</p>
                        <Link
                            to="/shop"
                            className="bg-secondColor text-white font-medium px-8 py-3 rounded-lg transition-colors"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Start Shopping
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {wishlist?.map((item, index) => (
                            <motion.div
                                key={index}
                                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                            >
                                <div className="p-5" >
                                    <div className="flex flex-col sm:flex-row gap-5">
                                        {/* Product Image */}
                                            <Link to={`/product/${item._id}`} className="flex-shrink-0 bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                                                <motion.img
                                                    src={item.productImages[0]}
                                                    alt={item.productName}
                                                    className="w-28 h-28 object-contain"
                                                    whileHover={{ scale: 1.05 }}
                                                    transition={{ duration: 0.3 }}
                                                />
                                            </Link>

                                        {/* Product Details */}
                                        <div className="flex-1 flex flex-col">
                                            <div className="mb-2">
                                                <h2 className="text-lg font-medium text-gray-800 mb-1 line-clamp-1">{item.productName}</h2>
                                                <p className="text-sm text-gray-500">Quantity: {item.weight}</p>
                                            </div>

                                            <div className="mt-1 mb-3">
                                                <Rating
                                                    initialValue={item.avgRating}
                                                    readonly
                                                    allowFraction
                                                    size={18}
                                                />
                                            </div>

                                            <div className="flex items-center gap-2 mb-4">
                                                <span className="text-xl font-bold text-gray-900">₹{item.discountedAmount || item.price}</span>
                                                {item.discountedAmount && (
                                                    <>
                                                        <span className="text-sm text-gray-400 line-through">₹{item.price}</span>
                                                        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                                                            {discountPercentage(item)}% off
                                                        </span>
                                                    </>
                                                )}
                                            </div>

                                            <div className="mt-auto flex flex-wrap gap-2">
                                                <motion.button
                                                    className="flex-1 bg-secondColor text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                >
                                                    <ShoppingCart className="h-4 w-4" />
                                                    <span>Add to Cart</span>
                                                </motion.button>
                                                <motion.button
                                                    className="p-2 text-gray-500 hover:text-red-500 border border-gray-200 rounded-lg transition-colors relative"
                                                    whileHover={{ scale: 1.05, borderColor: "#f56565" }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => toggleFavorite(item)}
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </motion.button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishList;