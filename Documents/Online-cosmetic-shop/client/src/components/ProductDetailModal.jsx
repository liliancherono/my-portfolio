import React from 'react';
import styled from 'styled-components';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 15px;
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 2rem;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 1rem;
`;

const ProductName = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  color: #2c2c2c;
  margin-bottom: 0.5rem;
`;

const ProductPrice = styled.p`
  font-size: 1.2rem;
  color: #8b5a3c;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const ProductDescription = styled.p`
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const IngredientsSection = styled.div`
  margin-bottom: 1.5rem;
`;

const IngredientsTitle = styled.h3`
  font-size: 1.2rem;
  color: #3a3a3a;
  margin-bottom: 0.5rem;
`;

const IngredientsList = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const Ingredient = styled.li`
  background: #f8f4f0;
  padding: 0.3rem 0.6rem;
  border-radius: 15px;
  font-size: 0.9rem;
`;

const ReviewsSection = styled.div`
  margin-bottom: 1.5rem;
`;

const ReviewsTitle = styled.h3`
  font-size: 1.2rem;
  color: #3a3a3a;
  margin-bottom: 0.5rem;
`;

const Review = styled.div`
  background: #f8f4f0;
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 0.5rem;
`;

const ReviewUser = styled.p`
  font-weight: 600;
  margin-bottom: 0.3rem;
`;

const ReviewRating = styled.p`
  color: #8b5a3c;
  margin-bottom: 0.3rem;
`;

const ReviewComment = styled.p`
  font-style: italic;
`;

const AddToCartBtn = styled.button`
  background: linear-gradient(135deg, #8b5a3c 0%, #a67c52 100%);
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 25px;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.05);
  }
`;

const ProductDetailModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <ProductImage src={product.image} alt={product.name} />
        <ProductName>{product.name}</ProductName>
        <ProductPrice>${product.price}</ProductPrice>
        <ProductDescription>{product.description}</ProductDescription>
        <IngredientsSection>
          <IngredientsTitle>Key Ingredients:</IngredientsTitle>
          <IngredientsList>
            {product.ingredients.map((ingredient, index) => (
              <Ingredient key={index}>{ingredient}</Ingredient>
            ))}
          </IngredientsList>
        </IngredientsSection>
        <ReviewsSection>
          <ReviewsTitle>Reviews:</ReviewsTitle>
          {product.reviews.map((review, index) => (
            <Review key={index}>
              <ReviewUser>{review.user}</ReviewUser>
              <ReviewRating>Rating: {review.rating}/5</ReviewRating>
              <ReviewComment>"{review.comment}"</ReviewComment>
            </Review>
          ))}
        </ReviewsSection>
        <AddToCartBtn onClick={() => onAddToCart(product)}>Add to Cart</AddToCartBtn>
      </ModalContent>
    </ModalOverlay>
  );
};

export default ProductDetailModal;