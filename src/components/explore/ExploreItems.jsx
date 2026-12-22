import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Countdown from "../home/Countdown";
import NftCardSkeleton from "../NftCardSkeleton";
import "./ExploreItems.css";
import AOS from "aos";

const ExploreItems = () => {
  const [nfts, setNfts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState(null);

  const fetchNfts = async (selectedFilter, signal) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore",
        {
          params: selectedFilter ? { filter: selectedFilter } : {},
          signal: signal,
        },
      );

      if (signal.aborted) {
        return;
      }

      if (!Array.isArray(response.data)) {
        throw new Error("Invalid NFT API response");
      }

      setNfts(response.data);
    } catch (error) {
      if (signal.aborted || axios.isCancel(error)) {
        return;
      }

      setError("Unable to load NFTs. Please refresh to try again.");
      console.error("Failed to fetch NFTs:", error);
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    setVisibleCount(8);
    fetchNfts(filter, controller.signal);

    return () => controller.abort();
  }, [filter]);

  useEffect(() => {
    if (!loading && !error) {
      AOS.refreshHard();
    }
  }, [nfts, visibleCount, loading, error]);

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + 4);
  };

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          aria-label="Sort NFTs"
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>
      {loading && (
        <p className="explore-loading-status" role="status">
          Loading NFTs...
        </p>
      )}
      {!loading && error && (
        <p className="col-12 explore-message" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && nfts.length === 0 && (
        <p className="col-12 explore-message" role="status">
          No NFTs found.
        </p>
      )}
      {loading
        ? Array.from({ length: 8 }, (_, index) => (
            <div
              key={`skeleton-${index}`}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
            >
              <NftCardSkeleton />
            </div>
          ))
        : !error &&
          nfts.slice(0, visibleCount).map((nft, index) => (
            <div
              key={nft.id}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
              data-aos="fade-up"
              data-aos-delay={(index % 4) * 100}
            >
              <div className="nft__item">
                <div className="author_list_pp">
                  <Link
                    to={`/author/${nft.authorId}`}
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                  >
                    <img
                      className="lazy"
                      src={nft.authorImage}
                      alt={`Author of ${nft.title}`}
                    />
                    <i className="fa fa-check"></i>
                  </Link>
                </div>
                <Countdown expiryDate={nft.expiryDate} />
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
                  <Link to={`/item-details/${nft.nftId}`}>
                    <img
                      src={nft.nftImage}
                      className="lazy nft__item_preview"
                      alt={nft.title}
                    />
                  </Link>
                </div>
                <div className="nft__item_info">
                  <Link to={`/item-details/${nft.nftId}`}>
                    <h4>{nft.title}</h4>
                  </Link>
                  <div className="nft__item_price">{nft.price} ETH</div>
                  <div className="nft__item_like">
                    <i className="fa fa-heart"></i>
                    <span>{nft.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
      {!loading && !error && visibleCount < nfts.length && (
        <div className="col-md-12 text-center">
          <button
            type="button"
            id="loadmore"
            className="btn-main lead"
            onClick={handleLoadMore}
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
