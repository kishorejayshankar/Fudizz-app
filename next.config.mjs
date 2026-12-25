/** @type {import('next').NextConfig} */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig = isStaticExport
  ? {
      output: "export",
      images: { unoptimized: true },
      basePath: process.env.BASE_PATH || "",
    }
  : {};

export default nextConfig;
