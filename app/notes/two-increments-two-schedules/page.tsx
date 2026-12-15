import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteIncrementSchedule");

export default function Page() {
  return <NotePage locale="ko" page="noteIncrementSchedule" />;
}
