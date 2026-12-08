import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteBackendSession");

export default function Page() {
  return <NotePage locale="ko" page="noteBackendSession" />;
}
