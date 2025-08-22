import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ApiService from "../../service/ApiService";
import { apiPaths } from "../../service/apiPaths";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { initializeCart, setTokenInCookie, setUserInfo, toggleAuthentication } from "../../redux/hejalSlice";

const PhoneNumber = () => {
    const [number, setNumber] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch()
    const location = useLocation();
    const { googleToken } = location.state || {};
    const [loading, setLoading] = useState();

    const handleNumber = (e) => {
        setNumber(e.target.value);
    };

    const sendNumberGoogle = async (e) => {
        setLoading(true)
        try {
            e.preventDefault();
            const response = await ApiService({
                method: "POST",
                endpoint: apiPaths.Google,
                data: {
                    googleToken,
                    path: 'signup'
                },
            });
            console.log("response ", response)
            if (response.errorCode) {
                toast.error(response.message || "Invalid OTP, try again!");
            } else {
                dispatch(setUserInfo(response.data?.user));
                dispatch(setTokenInCookie({ token: response.data?.token, refreshToken: response.data?.refreshToken }));
                dispatch(toggleAuthentication());
                if (response.user?.cart) {
                    dispatch(initializeCart(response.user.cart));
                }
                toast.success(response.message || "OTP sent successfully!");
                navigate("/");
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Internal server error");
        } finally {
            setLoading(false)
        }
    };

    useEffect(() => {
        if (!googleToken) {
            navigate("/signup");
        }
    }, [googleToken, navigate]);

    return (
        <div className="w-full h-screen flex items-center justify-start">
            <div className=" h-full w-full">
                <div className="">
                    <div className="w-full bg-[#efefef] h-full">

                        <form className="w-full h-screen flex items-center justify-center" onSubmit={sendNumberGoogle}>
                            <div className="px-6 max-w-[500px] min-h-[350px] bg-[#fff] py-10 w-full flex flex-col  overflow-y-scroll scrollbar-thin scrollbar-thumb-primeColor">
                                <h1 className="font-titleFont decoration-[1px] font-semibold text-[20px] mdl:text-[24px] mb-4">
                                    Enter your Phone Number
                                </h1>
                                <div className="flex flex-col justify-between gap-3 h-full flex-1">

                                    <div className="flex flex-col gap-.5">
                                        <p className="font-medium text-[14px]">Mobile Number</p>
                                        <input
                                            onChange={handleNumber}
                                            value={number}
                                            className="w-full lg:h-12 bg-transparent mb-4 h-8 placeholder:text-sm placeholder:tracking-wide px-4 text-base font-medium placeholder:font-normal border-b-[1px] border-gray-400 outline-none"
                                            type="text"
                                            placeholder="Enter Your Number"
                                        />
                                    </div>
                                    <div>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className={`bg-secondColor hover:bg-black text-black-200 hover:text-white cursor-pointer w-full text-base font-medium h-10 rounded-md duration-300 flex items-center justify-center ${loading ? "opacity-70 cursor-not-allowed" : ""
                                                }`}
                                        >
                                            {loading ? (
                                                <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-middle motion-reduce:animate-[spin_1.5s_linear_infinite]"></span>
                                            ) : (
                                                "Send Otp"
                                            )}
                                        </button>
                                        <p className="text-sm text-center font-titleFont font-medium mt-4">
                                            Don't have an Account?{" "}
                                            <Link to="/signin">
                                                <span className="hover:text-blue-600 duration-300">
                                                    Sign in
                                                </span>
                                            </Link>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PhoneNumber;
