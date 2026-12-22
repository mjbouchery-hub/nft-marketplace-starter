import React, { useEffect, useState } from "react";
import axios from "axios";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import { useParams } from "react-router-dom";
import "./Author.css";
import NftCardSkeleton from "../components/NftCardSkeleton";
import AOS from "aos";

const Author = () => {
  const { authorId } = useParams();
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  const fetchAuthor = async (selectedAuthorId, signal) => {
    setLoading(true);
    setError(null);
    setIsFollowing(false);
    setCopyStatus("");

    try {
      const response = await axios.get(
        "https://us-central1-nft-cloud-functions.cloudfunctions.net/authors",
        {
          params: { author: selectedAuthorId },
          signal: signal,
        },
      );

      if (signal.aborted) return;
      if (
        !response.data ||
        String(response.data.authorId) !== selectedAuthorId ||
        !Array.isArray(response.data.nftCollection)
      ) {
        throw new Error("Invalid author response");
      }

      setAuthor(response.data);
    } catch (error) {
      if (signal.aborted || axios.isCancel(error)) return;

      setError("Unable to load author. Please refresh to try again.");
      console.error("Failed to fetch author:", error);
    } finally {
      if (!signal.aborted) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    fetchAuthor(authorId, controller.signal);

    return () => controller.abort();
  }, [authorId]);

  useEffect(() => {
    if (!loading && !error && author) {
      AOS.refreshHard();
    }
  }, [author, loading, error]);

  const handleFollow = () => {
    setIsFollowing((prev) => !prev);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(author.address);
      setCopyStatus("Copied!");
    } catch (error) {
      setCopyStatus("Unable to copy.");
      console.error("Failed to copy wallet address:", error);
    }
  };

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              {loading ? (
                <>
                  <p className="author-loading-status" role="status">
                    Loading author...
                  </p>

                  <div className="col-md-12">
                    <div className="author-profile-skeleton" aria-hidden="true">
                      <div className="author-skeleton-details">
                        <div className="author-skeleton-avatar"></div>

                        <div className="author-skeleton-info">
                          <div className="author-skeleton-name"></div>
                          <div className="author-skeleton-tag"></div>
                          <div className="author-skeleton-wallet"></div>
                        </div>
                      </div>

                      <div className="author-skeleton-follow">
                        <div className="author-skeleton-followers"></div>
                        <div className="author-skeleton-button"></div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="row">
                      {Array.from({ length: 8 }, (_, index) => (
                        <div
                          key={`skeleton-${index}`}
                          className="col-lg-3 col-md-6 col-sm-6 col-xs-12"
                        >
                          <NftCardSkeleton />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : error || !author ? (
                <p className="col-12 author-message" role="alert">
                  {error || "Author not found."}
                </p>
              ) : (
                <>
                  <div className="col-md-12">
                    <div className="d_profile de-flex">
                      <div className="de-flex-col" data-aos="fade-up">
                        <div className="profile_avatar">
                          <img
                            src={author.authorImage}
                            alt={author.authorName}
                          />

                          <i className="fa fa-check"></i>
                          <div className="profile_name">
                            <h4>
                              {author.authorName}
                              <span className="profile_username">
                                @{author.tag}
                              </span>
                              <span id="wallet" className="profile_wallet">
                                {author.address}
                              </span>
                              <button
                                type="button"
                                id="btn_copy"
                                title="Copy wallet address"
                                onClick={handleCopy}
                              >
                                {copyStatus || "Copy"}
                              </button>

                              <span
                                role="status"
                                className="author-copy-status"
                              >
                                {copyStatus}
                              </span>
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div
                        className="profile_follow de-flex"
                        data-aos="fade"
                        data-aos-delay="150"
                      >
                        <div className="de-flex-col">
                          <div className="profile_follower">
                            {author.followers + (isFollowing ? 1 : 0)} followers
                          </div>
                          <button
                            type="button"
                            className="btn-main"
                            onClick={handleFollow}
                          >
                            {isFollowing ? "Unfollow" : "Follow"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="de_tab tab_simple">
                      <AuthorItems
                        items={author.nftCollection}
                        authorImage={author.authorImage}
                        authorName={author.authorName}
                        authorId={author.authorId}
                      />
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

export default Author;
