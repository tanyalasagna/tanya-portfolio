import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Earlier case study addresses, so links that were already shared still work
  async redirects() {
    return [
      { source: "/work/capstone", destination: "/work/frogslayer", permanent: true },
      { source: "/work/project-three", destination: "/work/loopyloop", permanent: true },
      { source: "/work/project-four", destination: "/", permanent: true },
      { source: "/work/return-on-imagination", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
