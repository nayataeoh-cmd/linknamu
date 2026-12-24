import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 프로필 사진 placeholder 이미지 허용
    remotePatterns: [new URL("https://placehold.co/**")],
  },
};

export default nextConfig;
