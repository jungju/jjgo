import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteCopyBeforeMask");

export default function Page() {
  return <NotePage locale="ko" page="noteCopyBeforeMask" />;
}
