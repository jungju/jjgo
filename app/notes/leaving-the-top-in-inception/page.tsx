import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteInceptionTop");

export default function Page() {
  return <NotePage locale="ko" page="noteInceptionTop" />;
}
