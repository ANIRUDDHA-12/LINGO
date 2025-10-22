import type { NextConfig } from "next";
console.log("Publishable Key:", process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
console.log("Secret Key:", process.env.CLERK_SECRET_KEY);


const nextConfig: NextConfig = {
  
  reactStrictMode: true,
};

export default nextConfig;
