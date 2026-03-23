import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ReelFeed = ({ items, onLike, onSave, emptyMessage }) => {
  const videoRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, [items]);

  if (!items || items.length === 0) {
    return <div className="loading">{emptyMessage}</div>;
  }

  return (
    <div className="reels-container">
      {items.map((item, index) => (
        <div key={item._id} className="reel-item">
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            src={item.video}
            muted
            loop
            playsInline
            className="reel-video"
          />
          <div className="reel-overlay">
            <div className="reel-title">
              {item.name || 'Delicious Food'}
            </div>
            <div className="reel-description">
              {item.description || 'No description available.'}
            </div>
            <div className="reel-actions">
              <button className="action-btn like-btn" onClick={() => onLike(item)}>
                ❤️ {item.likeCount || 0}
              </button>
              <button className="action-btn save-btn" onClick={() => onSave(item)}>
                💾 {item.savesCount || 0}
              </button>
            </div>
            <Link
              className="visit-store-btn"
              to={`/food-partner/${item.foodPartner}`}
              aria-label="visit store"
            >
              Visit Store
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReelFeed;