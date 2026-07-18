# Dhenuh Cow Ghee - Frontend

This is the Next.js frontend for the Dhenuh Cow Ghee E-commerce platform. It is built with React 18, Next.js (App Router), and Tailwind CSS.

## Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Environment Variables
Copy the example environment file and fill in your actual values:
```bash
cp .env.example .env.local
```
Make sure `NEXT_PUBLIC_API_URL` points to your running backend (usually `http://localhost:3001`), and `NEXTAUTH_URL` is `http://localhost:3000`.

### 3. Installation
Install the project dependencies:
```bash
npm install
```

### 4. Running the Development Server
Start the Next.js development server:
```bash
npm run dev
```
The application will be available at [http://localhost:3000](http://localhost:3000).

## Building for Production
To create an optimized production build:
```bash
npm run build
npm run start
```

## Features
- **NextAuth Integration**: Secure JWT-based authentication
- **Edge Rendering**: Optimized server-side rendered UI with Next.js App Router
- **Razorpay Checkout**: Seamless payment processing integration
- **Fully Responsive**: Mobile-first premium design approach
