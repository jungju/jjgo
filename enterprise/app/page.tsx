import { HomePage } from "./home/home-page";
import { pageMeta } from "./site-spec";
export const metadata = pageMeta("ko", "home");
export default function Home() {
  return <HomePage locale="ko" />;
}
