import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Project renamed from "Remote Controlled Car".
      { source: "/projects/rc-car", destination: "/projects/reverse-collision-lockout", permanent: true },
    ];
  },
};

export default nextConfig;
