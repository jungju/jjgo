import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "notePidLifetime");

export default function Page() {
  return <NotePage locale="ko" page="notePidLifetime" />;
}
