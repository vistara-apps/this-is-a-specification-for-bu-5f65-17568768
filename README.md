# RemixTippy

RemixTippy is a Base MiniApp that allows creators to easily receive tips via a customizable widget and for supporters to tip them easily, with automated payouts and recognition.

## Features

### Customizable Tipping Widget
An embeddable web widget that creators can customize with their branding and a brief message. It allows users to enter a tip amount and a message, payable with Base ETH.

### Automated Payouts
Tips received in ETH on Base are automatically processed and sent to the creator's designated wallet address.

### Tipping Leaderboard & Recognition
A public-facing leaderboard displaying top tippers and tipped creators on Base, fostering community engagement and friendly competition.

### Tipping Activity Dashboard
A simple dashboard for creators to view their total tips, recent transactions, and supporter activity.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript, Tailwind CSS
- **Styling**: Tailwind CSS with shadcn/ui components
- **Blockchain**: Base (Ethereum L2), ethers.js
- **Base MiniApp**: Base MiniKit for Farcaster Frames integration

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Base wallet (for testing)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/remixtippy.git
cd remixtippy
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Usage

### For Creators

1. Connect your Base wallet
2. Register as a creator
3. Customize your tipping widget
4. Embed the widget on your website or share as a Farcaster Frame
5. Receive tips directly to your wallet

### For Supporters

1. Visit a creator's tipping widget
2. Connect your Base wallet
3. Enter a tip amount and optional message
4. Confirm the transaction
5. See your name on the leaderboard

## Project Structure

```
remixtippy/
├── public/             # Static assets
├── src/
│   ├── components/     # React components
│   ├── contexts/       # React context providers
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Next.js pages
│   ├── styles/         # Global styles
│   ├── types/          # TypeScript type definitions
│   └── utils/          # Utility functions
├── .gitignore
├── next.config.js
├── package.json
├── README.md
├── tailwind.config.js
└── tsconfig.json
```

## API Documentation

### Frame API

The application provides Farcaster Frame endpoints for tipping:

- `POST /api/frame/tip/:creatorId` - Initiates a tipping flow
- `POST /api/frame/tip-success/:creatorId` - Handles successful tips

### OG Image API

The application provides endpoints for generating Open Graph images:

- `GET /api/og/creator/:creatorId` - Creator profile OG image
- `GET /api/og/tip/:creatorId` - Tip confirmation OG image
- `GET /api/og/success/:creatorId` - Tip success OG image

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- [Base](https://base.org/) for the L2 infrastructure
- [Farcaster](https://www.farcaster.xyz/) for the social protocol
- [shadcn/ui](https://ui.shadcn.com/) for the UI components
- [Next.js](https://nextjs.org/) for the React framework

