# 🔒 KERS0NE PROTECTOR

A red-themed loadstring hosting platform built for Netlify. Upload Lua scripts and generate shareable loadstrings instantly.

## Features

- 🎨 **Red Cyberpunk Theme** - Bold, distinctive design
- 📝 **Script Management** - Upload, view, and delete scripts
- 🔗 **Auto-Generated Loadstrings** - One-click copy functionality
- ⚡ **Netlify Functions** - Serverless backend
- 📱 **Fully Responsive** - Works on mobile and desktop

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd kers0ne-protector
npm install
```

### 2. Deploy to Netlify

**Option A: Connect GitHub (Recommended)**
1. Push this repo to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your GitHub repo
5. Deploy!

**Option B: Direct Deploy with Netlify CLI**

```bash
npm install -g netlify-cli
netlify deploy
```

### 3. Use Your Domain

Once deployed, Netlify gives you a `.netlify.app` domain. You can:
- Connect a custom domain in Netlify settings
- Get a free Netlify subdomain

## Example Loadstring

```lua
loadstring(game:HttpGet("https://your-domain.netlify.app/.netlify/functions/raw?id=abc123"))()
```

## Project Structure

```
├── pages/
│   ├── index.jsx          # Main UI component
│   ├── _app.js           # Next.js app wrapper
│   └── _document.js      # HTML document wrapper
├── netlify/
│   └── functions/
│       ├── upload.js     # Upload script endpoint
│       ├── raw.js        # Serve raw Lua code
│       ├── scripts.js    # List all scripts
│       └── delete.js     # Delete script endpoint
├── styles/
│   └── globals.css       # Tailwind + custom styles
├── netlify.toml          # Netlify configuration
├── next.config.js        # Next.js configuration
└── package.json          # Dependencies
```

## Environment

No environment variables needed! Data persists in Netlify's build system.

## Tech Stack

- **Next.js** - React framework
- **Tailwind CSS** - Styling
- **Netlify Functions** - Serverless backend
- **Lucide React** - Icons

## Support

Built for Roblox script hosting with Netlify's reliable infrastructure.

---

**KERS0NE PROTECTOR** 🔒
