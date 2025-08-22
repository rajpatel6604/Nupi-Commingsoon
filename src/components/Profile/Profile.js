import React, { useEffect, useState } from "react";
import ApiService from "../../service/ApiService";
import { apiPaths } from "../../service/apiPaths";
import { useDispatch, useSelector } from "react-redux";
import { setUserInfo } from "../../redux/hejalSlice";
import { Camera, ChevronDown, ChevronUp } from "lucide-react";
import toast from "react-hot-toast";

const Profile = () => {
  const [profile, setProfile] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [imageHover, setImageHover] = useState(false);
  const userInfo = useSelector((state) => state.hejal.userInfo);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [address, setAddress] = useState(null);
  const [formData, setFormData] = useState({
    societyName: "",
    houseNumber: "",
    street: "",
    city: "",
    country: "",
    state: "",
    pinCode: ""
  });

  const handleAddressInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await ApiService({
        method: "POST",
        endpoint: apiPaths.AddAddress,
        data: formData
      })
      setShowAddressForm(false);
      setFormData({
        societyName: "",
        houseNumber: "",
        street: "",
        city: "",
        country: "",
        state: "",
        pinCode: ""
      });
      let temp = address;
      temp.concat(response.data);
      setAddress((pres) => [...pres, response?.data])
    } catch (error) {
      toast.error(error?.response?.data?.message || "Somtinhg Went Wrong")
    }

  }

  useEffect(() => {
    const getAdderss = async () => {
      try {
        const response = await ApiService({
          method: "GET",
          endpoint: apiPaths.getAddress,
        });
        setAddress(response?.data)
      } catch (error) {
        toast.error(error.response.data.message || "Sometinhg Went Wrong")
      }
    }
    getAdderss();
  }, [])

  useEffect(() => {
    if (userInfo) {
      setProfile(userInfo);
    }
  }, [userInfo]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile((prev) => ({ ...prev, profileImage: file }));
    }
  };

  const handleSave = async () => {
    try {
      setIsLoading(true);
      const formData = new FormData();
      Object.keys(profile).forEach((key) => {
        if (key !== "profileImage") {
          formData.append(key, profile[key]);
        }
      });
      if (profile.profileImage instanceof File) {
        formData.append("profileImage", profile.profileImage);
      }
      await ApiService({
        method: "PUT",
        endpoint: apiPaths.UpdateProfile,
        data: formData,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setIsEditing(false);
      dispatch(setUserInfo(profile));

      // Show success message
      toast.success('Profile Update Successfully')
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.success('Error While Updating Profile')
    } finally {
      setIsLoading(false);
    }
  };

  const deleteAddress = async (addressId) => {
    try {
      const response = await ApiService({
        method: 'DELETE',
        endpoint: `${apiPaths.deleteAddress}/${addressId}`
      })
      setAddress(address?.filter((add) => add._id !== addressId))
    } catch (error) {
      toast.error(error.response.data.message || "Sometinhg Went Wrong")
    }
  }


  const profileFields = [
    { name: "fullName", label: "Full Name", isEditable: true },
    { name: "email", label: "Email", isEditable: false },
    { name: "phoneNumber", label: "Phone Number", isEditable: false }
  ];

  return (
    <div className="profile bg-gradient-to-r from-blue-50 to-indigo-50 min-h-screen py-10 px-4 transition-all duration-300">
      <div className="max-w-[1200px] mx-auto bg-white shadow-xl rounded-2xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
        {/* Header Section with curved design */}
        <div className="bg-secondColor h-48 relative">
          {/* Edit Button - Positioned on top right */}
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="absolute top-6 right-6 bg-white px-4 py-2 rounded-full shadow-lg hover:bg-indigo-50 transition-all duration-300 flex items-center space-x-2 font-medium"
          >
            <span>{isEditing ? "Cancel" : "Edit Profile"}</span>
          </button>

          {/* Profile Image - Centered and overlapping the curved section */}
          <div
            className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 cursor-pointer"
            onMouseEnter={() => setImageHover(true)}
            onMouseLeave={() => setImageHover(false)}
          >
            <div className="relative">
              <div className={`h-40 w-40 rounded-full border-4 border-white shadow-lg overflow-hidden transition-all duration-300 ${isEditing ? 'hover:opacity-75' : ''}`}>
                <img
                  className="h-full w-full object-cover"
                  alt="user-img"
                  src={
                    profile.profileImage instanceof File
                      ? URL.createObjectURL(profile.profileImage)
                      : profile.profileImage || "https://img.freepik.com/free-vector/blond-man-smiling_24877-82858.jpg"
                  }
                />
              </div>

              {/* Camera icon overlay for image edit */}
              {isEditing && (
                <label htmlFor="profile-image-upload" className={`absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full cursor-pointer transition-opacity duration-300 ${imageHover ? 'opacity-100' : 'opacity-0'}`}>
                  <Camera size={36} color="white" />
                  <input
                    id="profile-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="pt-24 pb-10 px-6 relative">
          {/* User Name Greeting */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 animate-fadeIn">
              Hey, {profile.fullName?.split(" ")[0] || "User"}
            </h1>
            <p className="text-gray-500 mt-1">Manage your personal information</p>
          </div>

          {/* Form Fields in a Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {profileFields.map((field) => (
              <div
                key={field.name}
                className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <label className="block text-gray-600 font-medium mb-2 text-sm">
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={profile[field.name] || ""}
                  readOnly={!field.isEditable || !isEditing}
                  onChange={handleInputChange}
                  className={`w-full border rounded-lg p-3 focus:outline-none transition-all duration-300 ${!field.isEditable || !isEditing
                    ? "bg-gray-50 text-gray-700"
                    : "border-indigo-200 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
                    }`}
                />
              </div>
            ))}
          </div>

          {/* Save Changes Button */}
          {isEditing && (
            <div className="mt-10 text-center">
              <button
                onClick={handleSave}
                disabled={isLoading}
                className={`bg-secondColor text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving Changes
                  </span>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          )}


        </div>

        {/* Address Section - Expandable instead of modal */}
        <div className="px-6 pb-10 flex flex-col items-center">
          <div className="my-6 space-y-4">
            <h2 className="text-lg font-medium text-gray-900">Your Saved address</h2>

            {(!address || address?.length === 0) ? (
              <p className="text-gray-500 italic">No address saved yet</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
                {address.map((add, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="inline-flex items-center justify-center rounded-full bg-blue-100 px-2.5 py-0.5 text-sm font-medium text-blue-800 mb-2">
                          Address {index + 1}
                        </span>
                        <p className="text-gray-900 font-medium">{add.houseNumber} , {add.societyName} , {add.street} , {add.city}, {add.pinCode}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button onClick={()=>{deleteAddress(add._id)}} className="text-gray-500 hover:text-red-600 p-1" title="Delete">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => setShowAddressForm(!showAddressForm)}
            className="bg-blue-600 mx-auto text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1 flex items-center space-x-2"
          >
            <span>Add Address</span>
            {showAddressForm ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {/* Expandable Address Form */}
          {showAddressForm && (
            <div className="w-full max-w-5xl
             mt-6 bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden transition-all duration-300 animate-slideDown">
              <div className="p-4 border-b border-gray-100">
                <h3 className="text-lg font-medium text-gray-900">Add New Address</h3>
              </div>

              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
                  <div>
                    <label htmlFor="houseNumber" className="block text-sm font-medium text-gray-700">Home</label>
                    <input type="text" id="houseNumber" name="houseNumber" value={formData.houseNumber} onChange={handleAddressInputChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3" placeholder="Enter your address" />
                  </div>
                  <div>
                    <label htmlFor="societyName" className="block text-sm font-medium text-gray-700">societyName</label>
                    <input type="text" id="societyName" name="societyName" value={formData.societyName} onChange={handleAddressInputChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3" placeholder="Enter your city" />
                  </div>
                  <div>
                    <label htmlFor="street" className="block text-sm font-medium text-gray-700">street</label>
                    <input type="text" id="street" name="street" value={formData.street} onChange={handleAddressInputChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3" placeholder="Enter your city" />
                  </div>
                  <div>
                    <label htmlFor="state" className="block text-sm font-medium text-gray-700">State</label>
                    <input type="text" id="state" name="state" value={formData.state} onChange={handleAddressInputChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3" placeholder="Enter your state" />
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">city</label>
                    <input type="text" id="city" name="city" value={formData.city} onChange={handleAddressInputChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3" placeholder="Enter your state" />
                  </div>
                  <div>
                    <label htmlFor="pinCode" className="block text-sm font-medium text-gray-700">Pin Code</label>
                    <input type="number" id="pinCode" name="pinCode" value={formData.pinCode} onChange={handleAddressInputChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3" placeholder="Enter your pin code" />
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country</label>
                    <input type="text" id="country" name="country" value={formData.country} onChange={handleAddressInputChange} className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3" placeholder="Enter your country" />
                  </div>
                </div>
                <div className="mt-6 flex justify-end space-x-3">
                  <button type="button" onClick={() => setShowAddressForm(false)} className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Cancel</button>
                  <button type="submit" className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Save Address</button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); max-height: 0; }
          to { opacity: 1; transform: translateY(0); max-height: 1000px; }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Profile;