/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  devIndicators: {
    appIsrStatus: false,
    buildActivity: false,
  },
  allowedDevOrigins: ['localhost', '127.0.0.1'],
};

export default nextConfig;
