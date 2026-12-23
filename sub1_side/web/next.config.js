/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/cobot3-ui",
  // 전시용 정적 빌드: out/ 을 nginx 가 바로 서빙한다 (~/thatshoon/demos/build.sh)
  ...(process.env.NEXT_PUBLIC_DEMO === "1" && { output: "export" }),
};

module.exports = nextConfig;
