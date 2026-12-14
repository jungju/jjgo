import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteLiveMusicContext");

export default function Page() {
  return <NotePage locale="ko" page="noteLiveMusicContext" />;
}
