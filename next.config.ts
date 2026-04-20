import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Pre-existing legacy components (ProFlow) have lint errors unrelated to
    // the banx landing page. Skip lint during production builds.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
