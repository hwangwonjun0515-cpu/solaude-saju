import type { NextConfig } from "next";

// 브라우저는 같은 사이트의 /api/... 로만 요청하고, Next 서버가 그 요청을 백엔드(FastAPI)로 전달한다.
// → https 사이트에서 http 백엔드를 직접 부르는 Mixed content가 없고, 로그인 쿠키도 같은 도메인에 저장된다.
// BACKEND_URL은 서버에서만 읽는 값이라 브라우저에 노출되지 않는다. (배포: Vercel 환경 변수, 로컬: 기본값)
const backendUrl = process.env.BACKEND_URL ?? "http://127.0.0.1:8080";

const nextConfig: NextConfig = {
  // 라운지·작업장은 Solaude에만 있는 화면이라, 단독 실행에서는 홈으로 보낸다 (합칠 때 옮기지 않는다)
  async redirects() {
    return ["/lounge", "/workspace"].map((source) => ({ source, destination: "/", permanent: false }));
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backendUrl}/:path*` }];
  },
};

export default nextConfig;
