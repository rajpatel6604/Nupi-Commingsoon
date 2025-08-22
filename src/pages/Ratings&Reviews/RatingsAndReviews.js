import React, { useState, useEffect, useRef } from "react";
import { Star, ThumbsUp, ThumbsDown, Edit, Trash } from "lucide-react";
import ApiService from "../../service/ApiService";
import { apiPaths } from "../../service/apiPaths";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import CustomerImageGallery from "./CustomerImageGallery ";

const RatingsAndReviews = ({ productId, productavgRating,isAlreadyRated,isUserPurchased  }) => {
  const [loading, setLoading] = useState(true);
  const [reviewsData, setReviewsData] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [userCanReview, setUserCanReview] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewImages, setReviewImages] = useState([]);
  const [uploadedImageUrls, setUploadedImageUrls] = useState([]); // Store uploaded image URLs
  const [submitting, setSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [existingReviewId, setExistingReviewId] = useState(null);
  const [userReview, setUserReview] = useState(null); // Store the user's review
  const reviewFormRef = useRef(null); // Reference to the review form
  const isLoggedIn = useSelector((state) => state.hejal.isLoggedIn);
  const userId = useSelector((state) => state.hejal.userInfo?._id);

  // Fetch reviews data
  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const response = await ApiService({
          method: "GET",
          endpoint: `${apiPaths.getRatings}/${productId}`,
        });

        if (response.success && response.data) {
          const { ratingData } = response.data;

          // Check if the logged-in user has already reviewed the product
          const foundUserReview = ratingData.find(
            (review) => review.user?._id === userId
          );

          if (foundUserReview) {
            setUserCanReview(false);
            setExistingReviewId(foundUserReview._id);
            setUserReview(foundUserReview);
          } else {
            setUserCanReview(isLoggedIn);
            setUserReview(null);
            setExistingReviewId(null);
          }

          // Process all rating data
          const processedData = {
            reviews: ratingData,
            totalReviews: ratingData.length,
            avgRating: productavgRating,
            ratingCounts: processRatingCounts(ratingData),
          };

          setReviewsData(processedData);
        } else {
          toast.error("Failed to load reviews");
        }
      } catch (err) {
        console.error("Error fetching reviews:", err);
        toast.error("Error loading reviews");
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchReviews();
    }
  }, [productId, isLoggedIn, userId]);

  // Process rating counts - added this function which was missing
  const processRatingCounts = (ratingData) => {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    ratingData.forEach((review) => {
      const rating =
        typeof review.rating === "object" && review.rating.$numberDecimal
          ? Math.round(Number(review.rating.$numberDecimal))
          : Math.round(Number(review.rating));

      if (rating >= 1 && rating <= 5) {
        counts[rating] += 1;
      }
    });

    return counts;
  };

  // Handle edit review
  const handleEditReview = () => {
    if (userReview) {
      setIsEditing(true);
      // Handle both number and string formats for rating
      const rating =
        typeof userReview.rating === "object" &&
        userReview.rating.$numberDecimal
          ? Number(userReview.rating.$numberDecimal)
          : Number(userReview.rating);

      setUserRating(rating);
      setReviewText(userReview.review || "");

      // For editing, set both the image URLs and the images state
      setUploadedImageUrls(userReview.images || []);
      setReviewImages([]);

      // Scroll to review form
      if (reviewFormRef.current) {
        reviewFormRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleDeleteReview = async () => {
    if (!existingReviewId) return;

    try {
      const response = await ApiService({
        method: "DELETE",
        endpoint: `${apiPaths.deleteReview}/${existingReviewId}`,
      });

      if (response.success) {
        toast.success("Review deleted successfully!");
        setExistingReviewId(null);
        setUserCanReview(isLoggedIn);
        setIsEditing(false);
        setUserReview(null);

        // Refetch reviews to update the list
        refreshReviewData();
      } else {
        toast.error(response.message || "Failed to delete review");
      }
    } catch (err) {
      console.error("Error deleting review:", err);
      toast.error("Error deleting review");
    }
  };

  const refreshReviewData = async () => {
    try {
      const refreshResponse = await ApiService({
        method: "GET",
        endpoint: `${apiPaths.getRatings}/${productId}`,
      });

      if (refreshResponse.success && refreshResponse.data) {
        const { ratingData } = refreshResponse.data;

        // Check if the user has a review after refresh
        const foundUserReview = ratingData.find(
          (review) => review.user?._id === userId
        );

        if (foundUserReview) {
          setUserCanReview(false);
          setExistingReviewId(foundUserReview._id);
          setUserReview(foundUserReview);
        } else {
          setUserCanReview(isLoggedIn);
          setUserReview(null);
          setExistingReviewId(null);
        }

        // Process all rating data
        const processedData = {
          reviews: ratingData,
          totalReviews: ratingData.length,
          avgRating: productavgRating,
          ratingCounts: processRatingCounts(ratingData),
        };

        setReviewsData(processedData);
      }
    } catch (err) {
      console.error("Error refreshing reviews:", err);
    }
  };

  // Submit review - handling empty images array
  const submitReview = async () => {
    if (!isLoggedIn) {
      toast.error("Please log in to submit a review");
      return;
    }

    if (userRating === 0) {
      toast.error("Please select a star rating");
      return;
    }

    if (!reviewText.trim()) {
      toast.error("Please add review content");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = isEditing ? apiPaths.updateReview : apiPaths.addRatings;
      const method = isEditing ? "PUT" : "POST";

      // Create FormData for multipart/form-data requests
      const formData = new FormData();
      formData.append("rating", userRating);
      formData.append("review", reviewText);
      formData.append("productId", productId);

      // If editing, add the review ID
      if (isEditing) {
        formData.append("ratingId", existingReviewId);
      }

      // Handle new images being uploaded
      if (reviewImages.length > 0) {
        // Append each new image with a unique key (images0, images1, etc.)
        reviewImages.forEach((file, index) => {
          formData.append(`images${index}`, file); // Changed from images${index} to images
        });
      }

      // Add previously uploaded images if editing
      if (isEditing && uploadedImageUrls.length > 0) {
        uploadedImageUrls.forEach((url, index) => {
          formData.append(`images${index}`, url);
        });
      }
      const response = await ApiService({
        method,
        endpoint,
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.success) {
        toast.success(
          isEditing
            ? "Review updated successfully!"
            : "Review submitted successfully!"
        );

        // Reset form if creating a new review, keep values if editing
        if (!isEditing) {
          setReviewText("");
          setUserRating(0);
          setReviewImages([]);
          setUploadedImageUrls([]);
        }

        setIsEditing(false);

        // Refresh reviews data
        refreshReviewData();
      } else {
        // Handle specific error cases
        if (response.message === "User is not purchsed product.") {
          toast.error("You must purchase this product before leaving a review");
        } else {
          toast.error(response.message || "Failed to submit review");
        }
      }
    } catch (err) {
      if (err.response?.data?.message) {
        // Display the specific error message from the server
        toast.error(err.response.data.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Modified to handle like/dislike functionality as toggle
  const voteReview = async (reviewId, voteType) => {
    if (!isLoggedIn) {
      toast.error("Please login");
      return;
    }

    try {
      // Use different endpoints for like and dislike
      const endpoint =
        voteType === "like"
          ? `${apiPaths.likeRating}/${reviewId}`
          : `${apiPaths.disLikeRating}/${reviewId}`;

      const response = await ApiService({
        method: "PUT",
        endpoint: endpoint,
      });

      if (response.success) {
        // Refresh reviews data to update like/dislike counts
        refreshReviewData();
      } else {
        toast.error(response.message || `Failed to ${voteType} review`);
      }
    } catch (err) {
      console.error(`Error ${voteType}ing review:`, err);
      toast.error(`Error ${voteType}ing review`);
    }
  };

  // Handle file input for review images
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setReviewImages((prevImages) => [...prevImages, ...files]);
  };

  // Remove an image - handle both uploaded and local images
  const handleRemoveImage = (index, type) => {
    if (type === "local") {
      setReviewImages(reviewImages.filter((_, i) => i !== index));
    } else {
      setUploadedImageUrls(uploadedImageUrls.filter((_, i) => i !== index));
    }
  };

  // Filter reviews based on active tab
  const filteredReviews =
    reviewsData?.reviews?.filter((review) => {
      if (review.user?._id === userId) return false; 

      // Handle both number and string formats for rating
      const reviewRating =
        typeof review.rating === "object" && review.rating.$numberDecimal
          ? Number(review.rating.$numberDecimal)
          : Number(review.rating);

      if (activeTab === "all") return true;
      if (activeTab === "5star") return reviewRating === 5;
      if (activeTab === "4star") return reviewRating === 4;
      if (activeTab === "3star") return reviewRating === 3;
      if (activeTab === "2star") return reviewRating === 2;
      if (activeTab === "1star") return reviewRating === 1;
      return true;
    }) || [];

  // Display limited reviews unless showAllReviews is true
  const displayedReviews = showAllReviews
    ? filteredReviews
    : filteredReviews.slice(0, 3);

  // Calculate percentage for rating bar
  const calculatePercentage = (rating) => {
    if (
      !reviewsData ||
      !reviewsData.totalReviews ||
      reviewsData.totalReviews === 0
    )
      return 0;
    const count = reviewsData.ratingCounts[rating] || 0;
    return (count / reviewsData.totalReviews) * 100;
  };

  // Check if user has liked or disliked a review
  const hasUserInteraction = (review, type) => {
    if (!isLoggedIn || !userId) return false;

    // Check if user ID is in likes or dislikes array
    if (type === "liked") {
      return review.likedBy && review.likedBy.includes(userId);
    } else if (type === "disliked") {
      return review.dislikedBy && review.dislikedBy.includes(userId);
    }
    return false;
  };

  const renderReview = (review) => {
    // Handle both number and string formats for rating
    const rating =
      typeof review.rating === "object" && review.rating.$numberDecimal
        ? Number(review.rating.$numberDecimal)
        : Number(review.rating);

    // Check if user has liked or disliked this review
    const userLiked = hasUserInteraction(review, "liked");
    const userDisliked = hasUserInteraction(review, "disliked");

    return (
      <div className="border-b pb-6 last:border-0">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center mb-2">
              <div
                className={`px-2 py-1 rounded text-xs font-medium text-white mr-2 ${
                  rating >= 4
                    ? "bg-green-500"
                    : rating >= 3
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              >
                {rating} ★
              </div>
              <h4 className="font-medium">{review.title}</h4>
            </div>
            <p className="text-gray-600 mb-3">{review.review}</p>

            {/* Review Images */}
            {review.images && review.images.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {review.images.map((img, idx) => (
                  <div key={idx} className="w-10 h-10 rounded overflow-hidden">
                    <img
                      src={img}
                      alt={`Review ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
            <div className="flex items-center">
              {review.user?.profileImage && (
                <img
                  src={review.user.profileImage}
                  alt={review.user.fullName}
                  className="w-4 h-4 rounded-full mr-1"
                />
              )}
              <h6 className="text-xs">{review.user?.fullName}</h6>
              <div className="flex items-center text-xs text-gray-500">
                <span className="ml-2">
                  {new Date(review.createdAt).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Like/Dislike Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => voteReview(review._id, "like")}
              className={`flex items-center text-xs p-1 rounded ${
                userLiked
                  ? "text-green-600 font-semibold"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <ThumbsUp
                size={16}
                className={`mr-1 ${userLiked ? "fill-green-600" : ""}`}
              />
              {review.likes || 0}
            </button>
            <button
              onClick={() => voteReview(review._id, "dislike")}
              className={`flex items-center text-xs p-1 rounded ${
                userDisliked
                  ? "text-red-600 font-semibold"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <ThumbsDown
                size={16}
                className={`mr-1 ${userDisliked ? "fill-red-600" : ""}`}
              />
              {review.dislikes || 0}
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 py-10 bg-white rounded-xl shadow-sm">
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 bg-white rounded-xl shadow-sm">
      <h2 className="text-2xl font-bold mb-4">Ratings & Reviews</h2>
      <div className="flex lg:flex-row flex-col lg:items-center justify-between mb-6">
        {/* Review Tabs */}
        <div className="flex flex-wrap pb-2">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 text-sm font-medium rounded-full mr-2 whitespace-nowrap ${
              activeTab === "all"
                ? "bg-secondColor text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All
          </button>
          {[5, 4, 3, 2, 1].map((star) => (
            <button
              key={star}
              onClick={() => setActiveTab(`${star}star`)}
              className={`px-4 py-2 text-sm font-medium rounded-full mr-2 whitespace-nowrap ${
                activeTab === `${star}star`
                  ? "bg-secondColor text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {star} ★
            </button>
          ))}
        </div>

        {/* Review actions */}
        <div className="flex gap-2">
          {/* Only show Rate Product button when user can review and doesn't have an existing review */}
          {userCanReview && !existingReviewId && (
            <button
              onClick={() => {
                if (reviewFormRef.current) {
                  reviewFormRef.current.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="px-4 py-2 bg-secondColor text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Rate Product
            </button>
          )}

          {/* Only show Edit/Delete buttons when user has an existing review */}
          {existingReviewId && (
            <>
              <button
                onClick={handleEditReview}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors flex items-center"
              >
                <Edit size={16} className="mr-2" />
                Edit
              </button>
              <button
                onClick={handleDeleteReview}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center"
              >
                <Trash size={16} className="mr-2" />
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-3 lg:flex-row flex-col">
        {reviewsData && (
          <div className="w-full lg:max-w-[400px] max-w-full mb-8 border p-4 rounded-lg bg-gray-50">
            {/* Ratings Summary */}
            <div className="flex items-center gap-2 mb-4">
              <div className="text-4xl font-bold">
                {productavgRating || reviewsData.avgRating?.toFixed(1) || "0.0"}
              </div>
              <div className="flex flex-col">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const avgRating =
                      productavgRating || reviewsData.avgRating || 0;
                    const roundedRating = Math.floor(avgRating);
                    const hasHalfStar = avgRating - roundedRating >= 0.5;

                    return (
                      <Star
                        key={star}
                        size={16}
                        className={
                          star <= roundedRating
                            ? "text-yellow-400 fill-yellow-400"
                            : star === roundedRating + 1 && hasHalfStar
                            ? "text-yellow-400 fill-yellow-400 half-filled"
                            : "text-gray-300"
                        }
                      />
                    );
                  })}
                </div>
                <div className="text-sm text-gray-500">
                  {reviewsData.totalReviews} Reviews
                </div>
              </div>
            </div>

            {/* Rating Bars */}
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = reviewsData.ratingCounts?.[rating] || 0;
                const percentage = calculatePercentage(rating);

                return (
                  <div key={rating} className="flex items-center">
                    <div className="w-8 text-sm text-gray-600">{rating}★</div>
                    <div className="flex-1 mx-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          rating >= 4
                            ? "bg-green-500"
                            : rating >= 3
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="w-10 text-sm text-gray-500 text-right">
                      {count}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Review Images Preview (if available) */}
            {reviewsData.reviews &&
              reviewsData.reviews.some(
                (review) => review.images && review.images.length > 0
              ) && <CustomerImageGallery reviewsData={reviewsData} />}
          </div>
        )}

        {/* User's Review Section (if exists) - Now scrollable */}
        {userReview && (
          <div className="mb-8 border p-4 rounded-lg bg-gray-50 flex-1">
            <h3 className="text-lg font-bold mb-4">Your Review</h3>
            <div className="max-h-64 overflow-y-auto pr-2">
              {renderReview(userReview)}
            </div>
          </div>
        )}
      </div>

      {/* Show the Review Form only when userCanReview is true OR when isEditing */}
      {((userCanReview && !existingReviewId) || isEditing) && (
        <div
          id="review-form"
          ref={reviewFormRef}
          className="mt-10 pt-8 border-t"
        >
          <h3 className="text-xl font-bold mb-6">
            {isEditing ? "Edit Your Review" : "Write a Review"}
          </h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setUserRating(star)}
                    className="text-2xl focus:outline-none"
                  >
                    <Star
                      size={24}
                      className={`${
                        star <= userRating
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="reviewContent"
                className="block text-sm font-medium mb-2"
              >
                Review Content
              </label>
              <textarea
                id="reviewContent"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondColor focus:border-transparent"
                placeholder="What did you like or dislike? How was your experience using this product?"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Add Photos (optional)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-lg file:border-0
                  file:text-sm file:font-medium
                  file:bg-secondColor file:text-white
                  hover:file:bg-green-600"
              />

              {/* Display all images - both previously uploaded and newly selected */}
              <div className="mt-2 flex flex-wrap gap-2">
                {/* Previously uploaded images */}
                {uploadedImageUrls.map((url, index) => (
                  <div key={`uploaded-${index}`} className="relative">
                    <img
                      src={url}
                      alt={`Upload preview ${index + 1}`}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index, "uploaded")}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}

                {/* Newly selected images */}
                {reviewImages.map((file, index) => (
                  <div key={`local-${index}`} className="relative">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Upload preview ${index + 1}`}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index, "local")}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <button
                onClick={submitReview}
                disabled={submitting}
                className="px-6 py-3 bg-secondColor text-white rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : isEditing ? (
                  "Update Review"
                ) : (
                  "Submit Review"
                )}
              </button>
              {isEditing && (
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setUserRating(0);
                    setReviewText("");
                    setReviewImages([]);
                    setUploadedImageUrls([]);
                  }}
                  className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors ml-4"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Other reviews section */}
      {displayedReviews.length > 0 && (
        <div className="mt-10 pt-8 border-t">
          <h3 className="text-xl font-bold mb-6">Customer Reviews</h3>
          <div className="space-y-6">
            {displayedReviews.map((review) => (
              <div key={review._id}>{renderReview(review)}</div>
            ))}
          </div>

          {filteredReviews.length > 3 && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setShowAllReviews(!showAllReviews)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                {showAllReviews
                  ? "Show Less"
                  : `View All ${filteredReviews.length} Reviews`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RatingsAndReviews;
