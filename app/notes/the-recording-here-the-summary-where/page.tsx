import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteRecordingFlow");

export default function Page() {
  return <NotePage locale="ko" page="noteRecordingFlow" />;
}
