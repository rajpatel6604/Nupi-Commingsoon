import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import searchImg from "../../assets/images/icon/search.png";
import ApiService from '../../service/ApiService';
import { apiPaths } from '../../service/apiPaths';
import { Link } from 'react-router-dom';
import { FileSearch, Type } from 'lucide-react';

const SearchProducts = ({ closeSearch }) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredProducts, setFilteredProducts] = useState(null);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [hasData,setHasData] = useState(false);
    const containerRef = useRef(null);

    const handleType = (e) => {
        setHasData(true);
        setCurrentPage(0);
        setSearchQuery(e.target.value);
    }

    const handleKeyDown = async (isNextPage=false) => {
        isNextPage ? console.log("this is step api calling for pagination for value ",searchQuery," for page : ",currentPage) : console.log("this is step 1 : this is normal api call");

        if(!hasData) return;

        (filteredProducts?.length == 0 || !filteredProducts || isNextPage) && searchQuery && setLoading(true);

        try {
        
            const response = await ApiService({
                method: "GET",
                endpoint: `${apiPaths.SearchProducts}?value=${searchQuery}&p=${currentPage}&l=12`,
            });

            if( !response?.data || (Array.isArray(response.data) && response.data.length < 12)) {
                setHasData(false);
            }
            
            isNextPage ? setFilteredProducts((pres)=>[...(pres || []),...(response.data || [])]) : setFilteredProducts(response.data) ;
        
        } catch (error) {
            console.error("Search error:", error);
        } finally {
             setLoading(false);
        }
    }

    useEffect(() => {
        document.body.style.overflow = "hidden"; // Disable scrolling

        return () => {
            document.body.style.overflow = "auto"; // Re-enable scrolling when component unmounts
        };
    }, []);


    useEffect(()=>{
        console.log("this si filtered prodcuts : ",filteredProducts);
    },[filteredProducts])

    useEffect(() => {
        const handleScroll = () => {
            const container = containerRef.current;
            if (container) {
                const { scrollTop, scrollHeight, clientHeight } = container;

                // Check if scrolled to the bottom
                if (scrollTop + clientHeight >= scrollHeight - 50 && !loading && hasData) {
                    setCurrentPage((prev) => prev + 1);
                }
            }
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener("scroll", handleScroll);
        }

        return () => {
            if (container) container.removeEventListener("scroll", handleScroll);
        };
    }, [loading,hasData]);

    useEffect(() => {
        if (currentPage > 0) {
            handleKeyDown(true);
        }
    }, [currentPage]);
    
    
    
    useEffect(() => {
        let timeoutId;
        if (searchQuery) {
            timeoutId = setTimeout(() => {
                console.log("this is function called done .");
                handleKeyDown();
            }, 700);
        } else {
            setFilteredProducts(null);
        }

        return () => timeoutId && clearTimeout(timeoutId);
    }, [searchQuery]);

    // Animation variants for empty state messages
    const messageVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: { 
            scale: 1, 
            opacity: 1,
            transition: { 
                type: "spring",
                stiffness: 400,
                damping: 15
            }
        }
    };

    return (
        <motion.div
            initial={{ y: -300, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="md:w-[80%] h-full md:max-h-[500px] mx-auto rounded-b-xl shadow-sm shadow-white border-[1px] border-gray-50 relative bg-[#fff] z-30 lg:px-[10%] px-[20px]"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="w-full max-w-[991px] flex justify-center items-center py-4 mx-auto relative">
                <img src={searchImg} alt="img" className="w-[32px] h-[19px] object-contain absolute left-3" />
                <input 
                    type="text" 
                    placeholder="Search..." 
                    placeholderTextColor="#000" 
                    onChange={(e) => { handleType(e) }} 
                    className="w-full h-[60px] px-12 outline-none border-[1px] border-gray-200 rounded-[40px]" 
                />
            </div>
            
            {/* Products container */}
            <div   ref={containerRef} className='overflow-y-auto h-full md:max-h-[400px] max-h-full rounded-lg scrollbar-none py-4'>
                <AnimatePresence mode="wait">
                    {loading ? (
                        // Original skeleton loading UI
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className='flex gap-3 items-center border-[1px] border-gray-200 rounded-lg p-4 skeleton h-[100px] mb-4'>
                                <div className='border-[1px] border-[#ccc] rounded-lg p-2 skeleton h-[80px] w-[80px]'>
                                </div>
                                <div className='p-2 flex flex-col justify-between skeleton h-[80px] border-[1px] border-[#ccc] w-full rounded-lg'>
                                    <div className='skeleton h-[15px] border-[1px] rounded-sm border-[#ccc] w-[20%]'></div>
                                    <div className='font-medium skeleton h-[15px] rounded-sm border-[1px] border-[#ccc] w-[50%]'></div>
                                </div>
                            </div>
                            <div className='flex gap-3 items-center border-[1px] border-gray-200 rounded-lg p-4 skeleton h-[100px]'>
                                <div className='border-[1px] border-[#ccc] rounded-lg p-2 skeleton h-[80px] w-[80px]'>
                                </div>
                                <div className='p-2 flex flex-col justify-between skeleton h-[80px] border-[1px] border-[#ccc] w-full rounded-lg'>
                                    <div className='skeleton h-[15px] border-[1px] rounded-sm border-[#ccc] w-[20%]'></div>
                                    <div className='font-medium skeleton h-[15px] rounded-sm border-[1px] border-[#ccc] w-[50%]'></div>
                                </div>
                            </div>
                        </motion.div>
                    ) : filteredProducts && filteredProducts.length > 0 ? (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6'
                        >
                            {Array.isArray(filteredProducts) &&
                                filteredProducts.map((item, index) => (
                                    <Link 
                                        to={`/product/${item._id}`} 
                                        onClick={closeSearch} 
                                        key={index} 
                                        className='flex items-center border-[1px] border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-300'
                                    >
                                        <div className='border-[1px] border-gray-200 rounded-lg p-2'>
                                            <img src={item.productImages[0]} alt="img" className='w-[80px] h-[60px] object-contain' />
                                        </div>
                                        <div className='p-2'>
                                            <h3>{item.productName}</h3>
                                            <h3 className='font-medium'>Weight : {item.weight}</h3>
                                        </div>
                                    </Link>
                                ))}
                        </motion.div>
                    ) : filteredProducts?.length === 0 ? (
                        // Enhanced "not found" message with animation
                        <motion.div
                            key="not-found"
                            className="flex flex-col items-center justify-center py-12"
                            variants={messageVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <FileSearch size={70} className="text-gray-400 mb-4" />
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
                                className="text-center"
                            >
                                <h3 className="text-xl font-medium text-gray-700 mb-2">No Results Found</h3>
                                <p className="text-gray-500">
                                    We couldn't find any products matching "{searchQuery}".
                                </p>
                                <p className="text-gray-500">
                                    Try checking your spelling or using different keywords.
                                </p>
                            </motion.div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="type-first"
                            className="flex flex-col items-center justify-center py-12"
                            variants={messageVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <Type size={70} className="text-gray-400 mb-4" />
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
                                className="text-center"
                            >
                                <h3 className="text-xl font-medium text-gray-700 mb-2">Search Products</h3>
                                <p className="text-gray-500">
                                    Type a keyword in the search box above to find products.
                                </p>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

export default SearchProducts;