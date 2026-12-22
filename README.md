# Ultraverse NFT Marketplace

A dynamic, responsive NFT marketplace frontend developed
as part of the Frontend Simplified Virtual Internship.

## Project Overview

Ultraverse transforms a static React starter project into
an API-driven marketplace experience featuring dynamic NFT
listings, author profiles, item details, loading states,
interactive components, and scroll animations.

## Features

- API-driven Hot Collections carousel
- Dynamic New Items carousel with live countdown timers
- Dynamic Top Sellers
- NFT exploration with sorting and progressive loading
- Dynamic author profiles
- Follow and unfollow interactions
- Wallet address copying
- Dynamic NFT item details
- Owner and creator profile navigation
- Skeleton loading states
- API error handling
- Responsive layouts
- AOS scroll animations
- Reduced-motion accessibility support

## Technologies Used

- React 17
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router v6
- Axios
- Keen Slider
- Animate on Scroll (AOS)
- Create React App
- Git and GitHub
- Vercel

## Application Routes

| Route | Description |
|---|---|
| `/` | Marketplace homepage |
| `/explore` | Browse and sort NFTs |
| `/author/:authorId` | Dynamic author profile |
| `/item-details/:nftId` | Dynamic NFT details |

## Running Locally

Tested with Node.js 24 and npm 11.

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Visit http://localhost:3000 in your browser.

## Production Build

```bash
npm run build
```

The optimized production files are generated in the
`build` directory.

## Deployment

Configured for Vercel with client-side routing support
through `vercel.json`.

## Dependency Maintenance

Removed the unused Firebase dependency and applied
compatible dependency updates.

The dependency audit reduced reported vulnerabilities
from 101 to 38. Remaining advisories require further
review and were not addressed through forced or breaking
dependency upgrades.

## Project Scope

This is an educational frontend marketplace demonstration.
Real cryptocurrency transactions, blockchain integration,
wallet authentication, and social sharing functionality
are outside the implemented scope.

## Acknowledgments

Developed as part of the Frontend Simplified Virtual
Internship using the provided starter project and APIs.

Image attribution is available in `image-credits.txt`.