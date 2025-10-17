/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // ensures /out folder is generated
  images: { unoptimized: true }
};
export default nextConfig;
