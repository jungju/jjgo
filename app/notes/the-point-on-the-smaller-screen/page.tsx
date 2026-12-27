import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteScreenPoint");

export default function Page() {
  return <NotePage locale="ko" page="noteScreenPoint" />;
}
