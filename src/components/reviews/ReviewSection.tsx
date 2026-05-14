import React, { useState, useEffect } from 'react';
import { reviewApi } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { Review, Artwork, Commission } from '@/types';
import { StarRating } from './StarRating';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { formatDistanceToNow } from 'date-fns';

interface ReviewSectionProps {
  artistId: string;
  artistName: string;
  artworkId?: number;
  commissionId?: number;
  onReviewSubmitted?: () => void;
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({
  artistId,
  artistName,
  artworkId,
  commissionId,
  onReviewSubmitted,
}) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [averageRating, setAverageRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadReviews();
  }, [artistId]);

  const loadReviews = async () => {
    try {
      const response = await reviewApi.getArtistReviews(artistId);
      if (response.data) {
        const reviewsData = response.data as Review[];
        setReviews(reviewsData);
      }

      const ratingResponse = await reviewApi.getArtistRating(artistId);
      if (ratingResponse.data) {
        setAverageRating(ratingResponse.data as number);
      }

      const countResponse = await reviewApi.getArtistReviewCount(artistId);
      if (countResponse.data) {
        setReviewCount(countResponse.data as number);
      }
    } catch (error) {
      console.error('Failed to load reviews:', error);
    }
  };

  const handleSubmitReview = async () => {
    if (!user || rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    setIsSubmitting(true);
    try {
      if (artworkId) {
        await reviewApi.createArtworkReview({
          userId: user.id.toString(),
          artistId,
          artworkId,
          rating,
          comment,
        });
      } else if (commissionId) {
        await reviewApi.createCommissionReview({
          userId: user.id.toString(),
          commissionId,
          rating,
          comment,
        });
      }

      toast.success('Review submitted successfully!');
      setShowForm(false);
      setRating(0);
      setComment('');
      loadReviews();
      onReviewSubmitted?.();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  const canUserReview = () => {
    if (!user) return false;
    if (user.id.toString() === artistId) return false;
    // Additional logic: check if user has purchased from this artist
    return true;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Reviews for {artistName}</CardTitle>
              <div className="flex items-center gap-2 mt-2">
                <StarRating rating={averageRating} size="lg" showNumber />
                <span className="text-muted-foreground">
                  ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            </div>
            {canUserReview() && !showForm && (
              <Button onClick={() => setShowForm(true)}>Write a Review</Button>
            )}
          </div>
        </CardHeader>
        {showForm && (
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Your Rating</label>
                <StarRating rating={rating} onRate={setRating} size="lg" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Your Review (optional)</label>
                <Textarea
                  placeholder="Share your experience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSubmitReview} disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </Button>
                <Button variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No reviews yet. Be the first to review!
          </div>
        ) : (
          reviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarFallback>
                      {review.userName.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{review.userName}</p>
                        <div className="flex items-center gap-2">
                          <StarRating rating={review.rating} size="sm" />
                          {review.isVerified && (
                            <span className="text-xs text-green-600 font-medium">
                              ✓ Verified Purchase
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    {review.comment && (
                      <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
