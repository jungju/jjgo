import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteLargestFolder");

export default function Page() {
  return <NotePage locale="ko" page="noteLargestFolder" />;
}
