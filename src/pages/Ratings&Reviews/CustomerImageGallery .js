import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const CustomerImageGallery = ({ reviewsData }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedReview, setSelectedReview] = useState(null);
  const [allImages, setAllImages] = useState([]);

  // Maximum number of images to show in the gallery
  const MAX_VISIBLE_IMAGES = 10;

  // Process all images from reviews
  useEffect(() => {
    if (reviewsData?.reviews) {
      const images = [];
      reviewsData.reviews.forEach((review) => {
        if (review.images && review.images.length > 0) {
          review.images.forEach((image) => {
            images.push({
              url: image,
              reviewId: review._id,
              review: review,
            });
          });
        }
      });
      setAllImages(images);
    }
  }, [reviewsData]);

  // Determine how many images to display
  const displayedImages = allImages.slice(0, MAX_VISIBLE_IMAGES);
  const remainingCount =
    allImages.length > MAX_VISIBLE_IMAGES
      ? allImages.length - MAX_VISIBLE_IMAGES
      : 0;

  // Open modal with selected image and review
  const openImageModal = (image, index) => {
    setSelectedImage({ ...image, index });
    setSelectedReview(image.review);
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedImage(null);
    setSelectedReview(null);
  };

  // Navigate to previous image in modal
  const prevImage = () => {
    const currentIndex = selectedImage.index;
    const newIndex = currentIndex > 0 ? currentIndex - 1 : allImages.length - 1;
    setSelectedImage({ ...allImages[newIndex], index: newIndex });
    setSelectedReview(allImages[newIndex].review);
  };

  // Navigate to next image in modal
  const nextImage = () => {
    const currentIndex = selectedImage.index;
    const newIndex = currentIndex < allImages.length - 1 ? currentIndex + 1 : 0;
    setSelectedImage({ ...allImages[newIndex], index: newIndex });
    setSelectedReview(allImages[newIndex].review);
  };

  // Handle "View All" click
  const handleViewAllClick = (e) => {
    e.stopPropagation(); // Prevent opening the modal
    // You can implement a view for all images or use the first image to open the modal
    if (allImages.length > 0) {
      openImageModal(allImages[0], 0);
    }
  };

  // If no images, don't render anything
  if (allImages.length === 0) return null;

  return (
    <div className="mt-6">
      <h3 className="text-sm font-medium mb-3">Customer Images</h3>
      <div className="flex flex-wrap gap-2">
        {displayedImages.map((image, index) => (
          <div
            key={`image-${index}`}
            className="relative w-16 h-16 rounded overflow-hidden border border-gray-200 cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => openImageModal(image, index)}
          >
            <img
              src={image.url}
              alt={`Customer review ${index + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Show remaining count on the last visible image if there are more */}
            {index === MAX_VISIBLE_IMAGES - 1 && remainingCount > 0 && (
              <div
                className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center text-white font-medium"
                onClick={handleViewAllClick}
              >
                +{remainingCount}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Image Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
          <div className="relative bg-white rounded-lg w-full max-w-4xl max-h-screen overflow-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b">
              <h3 className="text-lg font-medium">Customer Review Image</h3>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Main Image */}
                <div className="md:w-1/2 relative">
                  <img
                    src={selectedImage?.url}
                    alt="Customer review"
                    className="w-full h-auto max-h-96 object-contain"
                  />

                  {/* Image Navigation Controls */}
                  <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 flex justify-between px-2">
                    <button
                      onClick={prevImage}
                      className="bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
                    >
                      ←
                    </button>
                    <button
                      onClick={nextImage}
                      className="bg-white rounded-full p-2 shadow-md hover:bg-gray-100"
                    >
                      →
                    </button>
                  </div>

                  {/* Image Counter */}
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                    {selectedImage?.index + 1} of {allImages.length}
                  </div>
                </div>

                {/* Review Details */}
                {selectedReview && (
                  <div className="md:w-1/2">
                    <div className="flex items-center mb-2">
                      {/* Handle rating display with different data types */}
                      <div
                        className={`px-2 py-1 rounded text-xs font-medium text-white mr-2 ${
                          (typeof selectedReview.rating === "object" &&
                          selectedReview.rating.$numberDecimal
                            ? Number(selectedReview.rating.$numberDecimal)
                            : Number(selectedReview.rating)) >= 4
                            ? "bg-green-500"
                            : (typeof selectedReview.rating === "object" &&
                              selectedReview.rating.$numberDecimal
                                ? Number(selectedReview.rating.$numberDecimal)
                                : Number(selectedReview.rating)) >= 3
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                      >
                        {typeof selectedReview.rating === "object" &&
                        selectedReview.rating.$numberDecimal
                          ? Number(
                              selectedReview.rating.$numberDecimal
                            ).toFixed(1)
                          : Number(selectedReview.rating).toFixed(1)}{" "}
                        ★
                      </div>
                      <h4 className="font-medium">
                        {selectedReview.title || "Review"}
                      </h4>
                    </div>

                    <p className="text-gray-600 mb-3">
                      {selectedReview.review}
                    </p>

                    <div className="flex items-center">
                      {selectedReview.user?.profileImage && (
                        <img
                          src={selectedReview.user.profileImage}
                          alt={selectedReview.user.fullName}
                          className="w-4 h-4 rounded-full mr-1"
                        />
                      )}
                      <h6 className="text-xs">
                        {selectedReview.user?.fullName || "Anonymous"}
                      </h6>
                      <div className="flex items-center text-xs text-gray-500">
                        <span className="ml-2">
                          {new Date(
                            selectedReview.createdAt
                          ).toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>

                    {/* All images in gallery as thumbnails to navigate */}
                    <div className="mt-4">
                      <h5 className="text-sm font-medium mb-2">
                        Customer Gallery
                      </h5>
                      <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                        {allImages.map((img, idx) => (
                          <div
                            key={idx}
                            className={`w-12 h-12 rounded overflow-hidden cursor-pointer border-2 ${
                              selectedImage.index === idx
                                ? "border-secondColor"
                                : "border-transparent"
                            }`}
                            onClick={() => {
                              setSelectedImage({
                                ...allImages[idx],
                                index: idx,
                              });
                              setSelectedReview(allImages[idx].review);
                            }}
                          >
                            <img
                              src={img.url}
                              alt={`Gallery ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerImageGallery;
