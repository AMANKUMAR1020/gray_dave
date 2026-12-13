// ReviewIndex.jsx - Complete Reviews Page
import React, { useState, type FormEvent } from 'react';

interface Review {
    id: number;
    name: string;
    avatar: string;
    rating: number;
    review: string;
    date: string;
}

interface FormData {
    email: string;
    review: string;
    rating: number;
    name: string;
}

export default function ReviewIndex() {

  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      name: "Priya Sharma",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&round=full",
      rating: 5,
      review: "Absolutely breathtaking! The arrangements were perfect and the guides were incredibly knowledgeable. This was the trip of a lifetime!",
      date: "Jan 15, 2026"
    },
    {
      id: 2,
      name: "Rahul Patel",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&round=full",
      rating: 4,
      review: "Fantastic experience! The beaches were pristine and the service was top-notch. Minor delay in one transfer but overall excellent.",
      date: "Jan 12, 2026"
    },
    {
      id: 3,
      name: "Anita Reddy",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&round=full",
      rating: 5,
      review: "Exceeded all expectations! TravelHub made our family vacation unforgettable. Highly recommend for Indian travelers.",
      date: "Jan 10, 2026"
    },
    {
      id: 4,
      name: "Vikram Singh",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&round=full",
      rating: 5,
      review: "Best travel agency in Tamil Nadu! Seamless booking and incredible destinations. Already planning our next trip.",
      date: "Jan 8, 2026"
    }
  ]);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Customer Reviews
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Hear what our travelers have to say about their amazing journeys with TravelHub
          </p>
          <div className="flex items-center justify-center space-x-1 text-2xl mb-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400">⭐</span>
            ))}
            <span className="text-gray-400 ml-2">(4.9/5 from 2,847 reviews)</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Reviews Carousel Component */}
          <ReviewCarousel reviews={reviews} />

          {/* Review Form Component */}
          <ReviewForm />
          
        </div>
      </div>
    </div>
  );
}

// ReviewCarousel Component - Horizontal Reviews
const ReviewCarousel = ({ reviews }:{reviews:Review[]}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="relative">
      <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/50 dark:border-gray-700/50 sticky top-12">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 flex items-center">
          🌟 Featured Reviews
        </h2>
        
        {/* Horizontal Review Cards */}
        <div className="relative overflow-hidden rounded-2xl h-96">
          <div 
            className="flex transition-transform duration-700 ease-in-out h-full"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {reviews.map((review) => (
              <div key={review.id} className="min-w-full shrink-0 px-4">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-linear-to-r from-indigo-500 to-purple-600 w-8 scale-125 shadow-lg' 
                    : 'bg-white/60 dark:bg-gray-400 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevReview}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-700 p-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 backdrop-blur-sm border border-white/50"
          >
            ‹
          </button>
          <button
            onClick={nextReview}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-700 p-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 backdrop-blur-sm border border-white/50"
          >
            ›
          </button>
        </div>

        <p className="text-center mt-8 text-gray-500 dark:text-gray-400 text-sm">
          Swipe or click arrows to see more reviews
        </p>
      </div>
    </div>
  );
};

// Individual Review Card Component
const ReviewCard = ({ review }:{review:Review}) => {
  return (
    <div className="h-full flex flex-col justify-between p-8">
      <div>
        {/* Rating */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <span 
                key={i} 
                className={`text-2xl ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}
              >
                ⭐
              </span>
            ))}
          </div>
          <span className="font-bold text-gray-800 dark:text-white ml-2">({review.rating}/5)</span>
        </div>

        {/* Review Text */}
        <p className="text-lg text-gray-700 dark:text-gray-200 leading-relaxed mb-8 italic bg-linear-to-r from-transparent via-white to-transparent bg-clip-text">
          "{review.review}"
        </p>
      </div>

      {/* User Info */}
      <div className="flex items-center space-x-4 pt-6 border-t border-gray-200/50 dark:border-gray-700/50">
        <img
          src={review.avatar}
          alt={review.name}
          className="w-14 h-14 rounded-full ring-4 ring-indigo-100 dark:ring-gray-700 shadow-lg"
        />
        <div>
          <h4 className="font-bold text-gray-800 dark:text-white text-xl">{review.name}</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400">{review.date}</p>
        </div>
      </div>
    </div>
  );
};

// ReviewForm.tsx - TypeScript Version with Proper Typing

interface FormData {
  email: string;
  review: string;
  rating: number;
  name: string;
}

interface FormErrors {
  [key: string]: string;
}

const ReviewForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    review: '',
    rating: 0,
    name: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Simple and type-safe approach using 'name as keyof FormData'
    setFormData(prev => ({ 
        ...prev, 
        [name as keyof FormData]: value 
    }));
    
    // Clear error for this field
    if (errors[name as keyof FormData]) {
        setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormData];
        return newErrors;
        });
    }
    };

  const handleRatingChange = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }));
    
    // Clear rating error
    if (errors.rating) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.rating;
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    // Review validation
    if (!formData.review.trim()) {
      newErrors.review = 'Review is required';
    }
    
    // Rating validation
    if (formData.rating === 0) {
      newErrors.rating = 'Please select a rating';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      
      // Simulate API call
      console.log('Review submitted:', formData);
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({ email: '', review: '', rating: 0, name: '' });
        setSubmitted(false);
        setErrors({});
      }, 2000);
    }
  };

  // Check if form is ready to submit
  const isFormValid = formData.email.trim() && 
                     formData.name.trim() && 
                     formData.review.trim() && 
                     formData.rating > 0;

  return (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/50 dark:border-gray-700/50">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
        💬 Share Your Experience
      </h2>
      
      {submitted ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-linear-to-br from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl animate-bounce">
            ✅
          </div>
          <h3 className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-4">
            Thank You!
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Your review has been submitted successfully. It will appear after moderation.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Full Name *
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-4 rounded-2xl border-2 focus:ring-4 focus:ring-indigo-500/30 transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-base ${
                errors.name 
                  ? 'border-red-300 focus:border-red-400 ring-red-200' 
                  : 'border-gray-200 dark:border-gray-600 hover:border-indigo-300 focus:border-indigo-400'
              }`}
              placeholder="Enter your full name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="text-red-500 text-sm mt-1 animate-pulse" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-4 rounded-2xl border-2 focus:ring-4 focus:ring-indigo-500/30 transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-base ${
                errors.email 
                  ? 'border-red-300 focus:border-red-400 ring-red-200' 
                  : 'border-gray-200 dark:border-gray-600 hover:border-indigo-300 focus:border-indigo-400'
              }`}
              placeholder="your@email.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="text-red-500 text-sm mt-1 animate-pulse" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Rating Stars */}
          <div>
            <label htmlFor="rating" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Your Rating *
            </label>
            <div className="flex items-center space-x-1" role="radiogroup" aria-labelledby="rating">
              {([1, 2, 3, 4, 5] as number[]).map((star) => (
                <button
                  key={star}
                  type="button"
                  id={`rating-${star}`}
                  onClick={() => handleRatingChange(star)}
                  className={`text-3xl transition-all duration-300 p-1 rounded-lg hover:scale-110 focus:outline-none focus:ring-4 focus:ring-yellow-400/50 ${
                    star <= formData.rating
                      ? 'text-yellow-400'
                      : 'text-gray-300 hover:text-yellow-400'
                  } ${errors.rating ? 'hover:text-red-400' : ''}`}
                  aria-checked={star === formData.rating}
                  aria-label={`Rating of ${star} star${star !== 1 ? 's' : ''}`}
                >
                  ⭐
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              How would you rate your experience? (1-5 stars)
            </p>
            {errors.rating && (
              <p id="rating-error" className="text-red-500 text-sm mt-1 animate-pulse" role="alert">
                {errors.rating}
              </p>
            )}
          </div>

          {/* Review Textarea */}
          <div>
            <label htmlFor="review" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Your Review *
            </label>
            <textarea
              id="review"
              name="review"
              rows={5}
              value={formData.review}
              onChange={handleChange}
              className={`w-full px-4 py-4 rounded-2xl border-2 focus:ring-4 focus:ring-indigo-500/30 resize-vertical transition-all duration-300 bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm text-base ${
                errors.review 
                  ? 'border-red-300 focus:border-red-400 ring-red-200' 
                  : 'border-gray-200 dark:border-gray-600 hover:border-indigo-300 focus:border-indigo-400'
              }`}
              placeholder="Share your travel story with us... What made your trip special?"
              aria-invalid={!!errors.review}
              aria-describedby={errors.review ? "review-error" : undefined}
            />
            {errors.review && (
              <p id="review-error" className="text-red-500 text-sm mt-1 animate-pulse" role="alert">
                {errors.review}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!isFormValid}
            className={`w-full py-6 px-8 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-500 transform-gpu text-white flex items-center justify-center space-x-3 ${
              isFormValid
                ? 'bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 cursor-pointer'
                : 'bg-linear-to-r from-gray-400 to-gray-500 cursor-not-allowed opacity-60'
            }`}
            aria-label="Submit your review"
          >
            <span>🚀 Submit Your Review</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </form>
      )}
    </div>
  );
};


