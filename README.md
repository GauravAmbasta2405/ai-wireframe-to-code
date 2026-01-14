# Wireframe2Code

A web application that converts UI wireframes into React code using AI vision models. Built to help frontend developers quickly prototype and iterate on designs.

## Overview

This tool analyzes wireframe images and generates React components with Tailwind CSS styling. It serves as a starting point for frontend development, reducing the time spent on initial component setup and allowing developers to focus on refinement and functionality.

## Core Features

- Upload wireframe images and generate React components
- Multiple AI model options (Gemini, Llama, Qwen) via OpenRouter
- Live code preview and editing with Sandpack
- Project history and management
- User authentication and credit-based usage system
- Secure file storage for wireframe images

## Tech Stack

**Frontend**

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Radix UI components

**Backend**

- Next.js API Routes
- Drizzle ORM
- Neon PostgreSQL
- Supabase (Auth & Storage)

**External Services**

- OpenRouter API for AI models
- Supabase for authentication and file storage

## Setup Instructions

### Prerequisites

- Node.js 18 or higher
- PostgreSQL database (Neon)
- Supabase project
- OpenRouter API key

### Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/wireframe2code.git
cd wireframe2code
```

2. Install dependencies

```bash
npm install
```

3. Configure environment variables

Create `.env.local` file:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenRouter
OPENROUTER_AI_API_KEY=your_openrouter_api_key

# Database
DATABASE_URL=your_neon_database_url
```

4. Set up Supabase Storage

Create a public bucket named `FrameCraftAI` in your Supabase project for storing wireframe images.

5. Initialize database

```bash
npm run db:push
```

6. Run development server

```bash
npm run dev
```

Access the application at `http://localhost:3000`

## How It Works

1. User uploads a wireframe image
2. Selects an AI model and provides a description
3. System sends the image and prompt to OpenRouter API
4. Generated code is displayed in an interactive editor
5. User can preview, edit, and save the result

## Credit System

- New users receive 3 credits
- Each code generation consumes 1 credit
- Credits are verified before processing requests

## API Routes

- `/api/user` - User management and credit tracking
- `/api/wireframe-to-code` - CRUD operations for projects
- `/api/ai-model` - AI code generation endpoint

## Database Schema

**users**

- User profiles and credit balances

**wireframeToCode**

- Wireframe metadata and generated code

## Planned Enhancements

- Payment integration for credit purchases
- Code export functionality
- Additional AI model options
- Performance optimizations

## Live Demo

_Link will be added after deployment_

## 📸 Screenshots

![Dashboard Preview 1](public/image1.png)
![Dashboard Preview 2](public/image2.png)

---

---

## 👨‍💻 Author

**Gaurav Ambasta**

**Note:** Generated code serves as a starting point and typically requires refinement for production use. The tool is designed to accelerate initial development, not replace thorough frontend engineering.
