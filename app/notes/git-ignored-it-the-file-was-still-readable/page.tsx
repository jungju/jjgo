import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteIgnoredReadable");

export default function Page() {
  return <NotePage locale="ko" page="noteIgnoredReadable" />;
}
