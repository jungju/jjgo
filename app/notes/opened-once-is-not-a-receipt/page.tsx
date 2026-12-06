import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteOneTimeReceipt");

export default function Page() {
  return <NotePage locale="ko" page="noteOneTimeReceipt" />;
}
