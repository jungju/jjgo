import { HomePage } from "../home/home-page";
import { pageMeta } from "../site-spec";
export const metadata = pageMeta("en", "home");
export default function Home() {
  return <HomePage locale="en" />;
}
