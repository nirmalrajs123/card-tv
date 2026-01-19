import React from 'react';
import './SalesCard.css';

const SalesCard = ({
  name = "Alice Styles",
  date = "Oct 24, 2025",
  progress = 75,
  product = "Premium Plan",
  quantity = 120,
  price = "London",
  totalValue = "$6,000",
  image
}) => {
  return (
    <div className="sales-card">
      <div className="left-section">
        <div className="image-container">
          {image && <img src={image} alt="Destination" className="destination-image" />}
        </div>
        <div className="branding-info">
          <span className="label-text">Name</span>
          <span className="name-value">{name}</span>
          <span className="date-text">{date}</span>
        </div>
      </div>

      <div className="right-section">
        <div className="details-container">
          <div className="detail-item">
            <span className="detail-label">Product Name</span>
            <span className="detail-value">{product}</span>
          </div>


          <div className="detail-item">
            <span className="detail-label">Quantity</span>
            <span className="detail-value">{quantity}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Destination</span>
            <span className="detail-value">{price}</span>
          </div>


          <div className="detail-item total-section">
            <span className="detail-label">Total Sales Value</span>
            <span className="detail-value highlight-value">{totalValue}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesCard;
