import React, { useEffect, useState } from "react";
import axios from "axios";
import EthImage from "../images/ethereum.svg";
import { Link, useParams } from "react-router-dom";
import "./ItemDetails.css";
import AOS from "aos";

const ItemDetails = () => {
  const { nftId } = useParams();
  const [nft, setNft] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [nftId]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchNft = async () => {
      setLoading(true);
      setError(null);
      setNft(null);

      try {
        const response = await axios.get(
          "https://us-central1-nft-cloud-functions.cloudfunctions.net/itemDetails",
          {
            params: { nftId: nftId },
            signal: controller.signal,
          },
        );

        if (controller.signal.aborted) return;

        if (!response.data || String(response.data.nftId) !== nftId) {
          setError("NFT not found.");
          return;
        }

        setNft(response.data);
      } catch (error) {
        if (controller.signal.aborted || axios.isCancel(error)) return;

        setError("Unable to load NFT. Please refresh to try again.");
        console.error("Failed to fetch NFT:", error);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchNft();

    return () => controller.abort();
  }, [nftId]);

  useEffect(() => {
    if (!loading && !error && nft) {
      AOS.refreshHard();
    }
  }, [nft, loading, error]);

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>
        <section aria-label="section" className="mt90 sm-mt-0">
          <div className="container">
            <div className="row">
              {loading ? (
                <>
                  <span className="item-details-loading-status" role="status">
                    Loading NFT...
                  </span>

                  <div className="col-md-6" aria-hidden="true">
                    <div className="item-details-skeleton item-details-skeleton-image"></div>
                  </div>

                  <div className="col-md-6" aria-hidden="true">
                    <div className="item_info">
                      {/* Title */}
                      <div className="item-details-skeleton item-details-skeleton-title"></div>

                      {/* Views and likes */}
                      <div className="item-details-skeleton-counts">
                        <div className="item-details-skeleton item-details-skeleton-count"></div>
                        <div className="item-details-skeleton item-details-skeleton-count"></div>
                      </div>

                      {/* Description */}
                      <div className="item-details-skeleton item-details-skeleton-description"></div>
                      <div className="item-details-skeleton item-details-skeleton-description"></div>
                      <div className="item-details-skeleton item-details-skeleton-description item-details-skeleton-description-short"></div>

                      {/* Owner */}
                      <div className="item-details-skeleton item-details-skeleton-label"></div>
                      <div className="item-details-skeleton-author">
                        <div className="item-details-skeleton item-details-skeleton-avatar"></div>
                        <div className="item-details-skeleton item-details-skeleton-name"></div>
                      </div>

                      {/* Creator */}
                      <div className="item-details-skeleton item-details-skeleton-label"></div>
                      <div className="item-details-skeleton-author">
                        <div className="item-details-skeleton item-details-skeleton-avatar"></div>
                        <div className="item-details-skeleton item-details-skeleton-name"></div>
                      </div>

                      {/* Price */}
                      <div className="item-details-skeleton item-details-skeleton-label"></div>
                      <div className="item-details-skeleton item-details-skeleton-price"></div>
                    </div>
                  </div>
                </>
              ) : error || !nft ? (
                <p className="col-12 text-center" role="alert">
                  {error || "NFT not found."}
                </p>
              ) : (
                <>
                  <div
                    className="col-md-6 text-center"
                    data-aos="fade-up"
                    data-aos-duration="1500"
                  >
                    <img
                      src={nft.nftImage}
                      className="img-fluid img-rounded mb-sm-30 nft-image"
                      alt={nft.title}
                    />
                  </div>
                  <div
                    className="col-md-6"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    <div className="item_info">
                      <h2>
                        {nft.title} #{nft.tag}
                      </h2>
                      <div className="item_info_counts">
                        <div className="item_info_views">
                          <i className="fa fa-eye"></i>
                          {nft.views}
                        </div>
                        <div className="item_info_like">
                          <i className="fa fa-heart"></i>
                          {nft.likes}
                        </div>
                      </div>
                      <p>{nft.description}</p>
                      <div className="d-flex flex-row">
                        <div className="mr40">
                          <h6>Owner</h6>
                          <div className="item_author">
                            <div className="author_list_pp">
                              <Link to={`/author/${nft.ownerId}`}>
                                <img
                                  className="lazy"
                                  src={nft.ownerImage}
                                  alt={nft.ownerName}
                                />
                                <i className="fa fa-check"></i>
                              </Link>
                            </div>
                            <div className="author_list_info">
                              <Link to={`/author/${nft.ownerId}`}>
                                {nft.ownerName}
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div></div>
                      </div>
                      <div className="de_tab tab_simple">
                        <div className="de_tab_content">
                          <h6>Creator</h6>
                          <div className="item_author">
                            <div className="author_list_pp">
                              <Link to={`/author/${nft.creatorId}`}>
                                <img
                                  className="lazy"
                                  src={nft.creatorImage}
                                  alt={nft.creatorName}
                                />
                                <i className="fa fa-check"></i>
                              </Link>
                            </div>
                            <div className="author_list_info">
                              <Link to={`/author/${nft.creatorId}`}>
                                {nft.creatorName}
                              </Link>
                            </div>
                          </div>
                          <div className="spacer-40"></div>
                          <h6>Price</h6>
                          <div className="nft-item-price">
                            <img src={EthImage} alt="ETH" />
                            <span>{nft.price}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ItemDetails;
