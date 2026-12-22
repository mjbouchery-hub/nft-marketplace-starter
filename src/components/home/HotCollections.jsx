import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import "./HotCollections.css";
import AOS from "aos";

const HotCollectionSkeleton = () => {
  return (
    <div className="nft_coll skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-image"></div>
      <div className="skeleton skeleton-avatar"></div>
      <div className="skeleton skeleton-title"></div>
      <div className="skeleton skeleton-code"></div>
    </div>
  );
};

const HotCollections = () => {
  const [collections, setCollections] = useState([]);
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

  const fetchCollections = async () => {
    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections",
      );

      setCollections(response.data);
    } catch (error) {
      console.error("Failed to fetch hot collections:", error);
      setError("Unable to load collections. Please refresh to try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  useEffect(() => {
    instanceRef.current?.update();

    if (!loading) {
      AOS.refreshHard();
    }
  }, [collections, loading, instanceRef]);

  return (
    <section id="section-collections" className="no-bottom">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center" data-aos="fade-up">
              <h2>Hot Collections</h2>
              <div className="small-border bg-color-2"></div>
            </div>
          </div>
          {error && (
            <p className="hot-collections-error" role="alert">
              {error}
            </p>
          )}
          <div
            className="hot-collections-carousel"
            data-aos={!loading && !error ? "fade" : undefined}
            data-aos-delay="100"
            data-aos-duration="1500"
          >
            <div
              key={loading ? "loading" : "loaded"}
              ref={sliderRef}
              className="keen-slider"
            >
              {loading
                ? Array.from({ length: 6 }, (_, index) => (
                    <div
                      className="keen-slider__slide"
                      key={`skeleton-${index}`}
                    >
                      <HotCollectionSkeleton />
                    </div>
                  ))
                : collections.map((collection) => (
                    <div className="keen-slider__slide" key={collection.id}>
                      <div className="nft_coll">
                        <div className="nft_wrap">
                          <Link to={`/item-details/${collection.nftId}`}>
                            <img
                              src={collection.nftImage}
                              className="lazy img-fluid"
                              alt={collection.title}
                            />
                          </Link>
                        </div>
                        <div className="nft_coll_pp">
                          <Link to={`/author/${collection.authorId}`}>
                            <img
                              className="lazy pp-coll"
                              src={collection.authorImage}
                              alt={`Author of ${collection.title}`}
                            />
                          </Link>
                          <i className="fa fa-check"></i>
                        </div>
                        <div className="nft_coll_info">
                          <Link to="/explore">
                            <h4>{collection.title}</h4>
                          </Link>
                          <span>ERC-{collection.code}</span>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
            <div
              className="hot-collections-controls"
              hidden={loading || !!error}
            >
              <button
                type="button"
                aria-label="Previous collection"
                onClick={() => instanceRef.current?.prev()}
              >
                &#10094;
              </button>

              <button
                type="button"
                aria-label="Next collection"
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

export default HotCollections;
