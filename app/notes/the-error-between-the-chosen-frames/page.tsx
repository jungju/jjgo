import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteSelectedFrames");

export default function Page() {
  return <NotePage locale="ko" page="noteSelectedFrames" />;
}
