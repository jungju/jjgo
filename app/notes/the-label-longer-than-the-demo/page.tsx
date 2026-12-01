import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteLongLabel");

export default function Page() {
  return <NotePage locale="ko" page="noteLongLabel" />;
}
