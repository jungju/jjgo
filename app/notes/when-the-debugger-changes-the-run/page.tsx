import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteDebuggerRun");

export default function Page() {
  return <NotePage locale="ko" page="noteDebuggerRun" />;
}
