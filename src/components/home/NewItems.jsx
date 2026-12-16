import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import "./NewItems.css";
import Countdown from "./Countdown";

const NewItemSkeleton = () => {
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

const NewItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [sliderRef, instanceRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 1,
      spacing: 24,
    },
    breakpoints: {
      "(min-width: 576px)": {
        slides: { perView: 2, spacing: 24 },
      },
      "(min-width: 992px)": {
        slides: { perView: 3, spacing: 24 },
      },
      "(min-width: 1200px)": {
        slides: { perView: 4, spacing: 24 },
      },
    },
  });
  const fetchItems = async () => {
    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/newItems",
      );

      setItems(response.data);
    } catch (error) {
      console.error("Failed to fetch new items:", error);
      setError("Unable to load new items. Please refresh to try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    instanceRef.current?.update();
  }, [items, loading, instanceRef]);

  return (
    <section id="section-items" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center">
              <h2>New Items</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          {loading && (
            <p className="new-items-loading-status" role="status">
              Loading new items...
            </p>
          )}

          {error && (
            <p className="new-items-error" role="alert">
              {error}
            </p>
          )}
          <div className="new-items-carousel">
            <div
              key={loading ? "loading" : "loaded"}
              ref={sliderRef}
              className="keen-slider"
            >
              {loading
                ? Array.from({ length: 7 }, (_, index) => (
                    <div
                      className="keen-slider__slide"
                      key={`skeleton-${index}`}
                    >
                      <NewItemSkeleton />
                    </div>
                  ))
                : items.map((item) => (
                    <div className="keen-slider__slide" key={item.id}>
                      <div className="nft__item">
                        <div className="author_list_pp">
                          <Link
                            to="/author"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                          >
                            <img
                              className="lazy"
                              src={item.authorImage}
                              alt={`Author of ${item.title}`}
                            />
                            <i className="fa fa-check"></i>
                          </Link>
                        </div>
                        <Countdown expiryDate={item.expiryDate} />

                        <div className="nft__item_wrap">
                          <div className="nft__item_extra">
                            <div className="nft__item_buttons">
                              <button>Buy Now</button>
                              <div className="nft__item_share">
                                <h4>Share</h4>
                                <a href="" target="_blank" rel="noreferrer">
                                  <i className="fa fa-facebook fa-lg"></i>
                                </a>
                                <a href="" target="_blank" rel="noreferrer">
                                  <i className="fa fa-twitter fa-lg"></i>
                                </a>
                                <a href="">
                                  <i className="fa fa-envelope fa-lg"></i>
                                </a>
                              </div>
                            </div>
                          </div>

                          <Link to="/item-details">
                            <img
                              src={item.nftImage}
                              className="lazy nft__item_preview"
                              alt={item.title}
                            />
                          </Link>
                        </div>
                        <div className="nft__item_info">
                          <Link to="/item-details">
                            <h4>{item.title}</h4>
                          </Link>
                          <div className="nft__item_price">
                            {item.price} ETH
                          </div>
                          <div className="nft__item_like">
                            <i className="fa fa-heart"></i>
                            <span>{item.likes}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
            <div
              className="new-items-controls"
              hidden={loading || !!error || items.length === 0}
            >
              <button
                type="button"
                aria-label="Previous item"
                onClick={() => instanceRef.current?.prev()}
              >
                &#10094;
              </button>

              <button
                type="button"
                aria-label="Next item"
                onClick={() => instanceRef.current?.next()}
              >
                &#10095;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewItems;
