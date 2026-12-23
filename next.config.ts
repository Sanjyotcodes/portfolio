import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Project renamed from "Remote Controlled Car".
      { source: "/projects/rc-car", destination: "/projects/reverse-collision-lockout", permanent: true },
      // Football Fitness continued as AthleteGuard AI.
      { source: "/projects/football-injury", destination: "/projects/athleteguard-ai", permanent: true },
    ];
  },
};

export default nextConfig;
