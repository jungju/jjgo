import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteDecodeWait");

export default function Page() {
  return <NotePage locale="ko" page="noteDecodeWait" />;
}
