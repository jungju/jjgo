import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteMixedSnapshot");

export default function Page() {
  return <NotePage locale="ko" page="noteMixedSnapshot" />;
}
