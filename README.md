# MD2PDF - Markdown Formatter for Text-to-Speech

Convert Markdown formatted text to plain text for 11 Labs and other text-to-speech services. Built with Bun, React, and Shadcn UI.

## Problem It Solves

When Claude creates research reports as artifacts, they're in Markdown format. When you try to copy this text to 11 Labs for text-to-speech, it reads the Markdown syntax literally (like "**bold**" instead of just "bold"). This tool strips all Markdown syntax while preserving the content, making it perfect for text-to-speech services.

## Features

- ✨ **Live Preview** - See your formatted Markdown in real-time
- 📋 **Copy Plain Text** - Strips all Markdown syntax for clean text
- 📄 **Export PDF** - Save beautifully formatted documents
- 🎨 **Modern UI** - Clean interface built with Shadcn UI
- ⚡ **Fast** - Powered by Bun for lightning-fast performance
- 🧪 **Tested** - Comprehensive test suite included

## Quick Start

### Prerequisites

- [Bun](https://bun.sh) installed on your system

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd MD2PDF

# Install dependencies
bun install

# Start the development server
bun dev
```

The app will open at `http://localhost:5173`

## Usage

1. **Paste Markdown** - Copy your Markdown text from Claude (or anywhere) and paste it into the left panel
2. **Preview** - See the formatted result in the right panel
3. **Copy Plain Text** - Click the "Copy Plain Text" button to get text without Markdown syntax
4. **Export PDF** (optional) - Save your formatted document as a PDF

### Example Workflow for 11 Labs

1. Get your research report from Claude
2. Paste the Markdown into MD2PDF
3. Click "Copy Plain Text"
4. Paste into 11 Labs
5. Enjoy properly formatted speech! 🎉

## Scripts

```bash
# Development server with hot reload
bun dev

# Build for production
bun build

# Run tests
bun test

# Preview production build
bun preview
```

## Testing

The project includes a comprehensive test suite for the Markdown-to-plain-text conversion:

```bash
bun test
```

Tests cover:
- Bold and italic removal
- Header stripping
- Code block handling
- Link and image processing
- List marker removal
- And more!

## Tech Stack

- **Runtime**: Bun
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Markdown Rendering**: react-markdown + remark-gfm
- **Markdown to Plain Text**: remove-markdown
- **PDF Export**: jsPDF + html2canvas

## Project Structure

```
MD2PDF/
├── src/
│   ├── components/
│   │   └── ui/          # Shadcn UI components
│   ├── lib/
│   │   ├── utils.ts     # Utility functions
│   │   └── utils.test.ts # Tests
│   ├── App.tsx          # Main application
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Why Bun?

Bun is an all-in-one JavaScript runtime & toolkit designed for speed:
- 🚀 Faster package installation than npm/yarn
- ⚡ Built-in test runner (no Jest needed)
- 📦 Native TypeScript support
- 🛠️ Bundler, transpiler, and package manager in one

## Contributing

Feel free to open issues or submit PRs!

## License

MIT

---

Built with ❤️ for making Claude's Markdown outputs work seamlessly with 11 Labs
