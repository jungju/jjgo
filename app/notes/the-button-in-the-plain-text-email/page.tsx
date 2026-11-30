import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "notePlainEmailLink");

export default function Page() {
  return <NotePage locale="ko" page="notePlainEmailLink" />;
}
