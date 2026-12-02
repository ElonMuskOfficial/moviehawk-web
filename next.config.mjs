/** @type {import('next').NextConfig} */
const nextConfig = {
  // The home page is the first site's listing: answered by Vercel's network, no function.
  async redirects() {
    return [{ source: "/", destination: "/hdhub4u", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
