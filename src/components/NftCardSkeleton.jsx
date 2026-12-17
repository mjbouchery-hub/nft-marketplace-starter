import React from "react";
import "./NftCardSkeleton.css";

const NftCardSkeleton = () => {
  return (
    <div className="nft__item new-item-skeleton" aria-hidden="true">
      <div className="new-item-skeleton-header">
        <div className="skeleton skeleton-avatar"></div>
        <div className="skeleton skeleton-countdown"></div>
      </div>

      <div className="skeleton skeleton-image"></div>
      <div className="skeleton skeleton-title"></div>

      <div className="new-item-skeleton-footer">
        <div className="skeleton skeleton-price"></div>
        <div className="skeleton skeleton-likes"></div>
      </div>
    </div>
  );
};

export default NftCardSkeleton;