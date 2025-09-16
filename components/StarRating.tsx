
import React from 'react';
import { StarIcon } from './icons/StarIcon';
import { HalfStarIcon } from './icons/HalfStarIcon';
import { EmptyStarIcon } from './icons/EmptyStarIcon';

interface StarRatingProps {
  rating: number; // Rating out of 10
  className?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, className }) => {
  const stars = [];
  const ratingOutOf5 = rating / 2;
  const roundedRating = Math.round(ratingOutOf5 * 2) / 2;

  const fullStars = Math.floor(roundedRating);
  const hasHalfStar = roundedRating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  for (let i = 0; i < fullStars; i++) {
    stars.push(<StarIcon key={`full-${i}`} className="w-7 h-7 text-indigo-400" />);
  }

  if (hasHalfStar) {
    stars.push(<HalfStarIcon key="half" className="w-7 h-7 text-indigo-400" />);
  }

  for (let i = 0; i < emptyStars; i++) {
    stars.push(<EmptyStarIcon key={`empty-${i}`} className="w-7 h-7 text-indigo-400" />);
  }

  return <div className={`flex items-center gap-0.5 ${className}`}>{stars}</div>;
};

export default StarRating;