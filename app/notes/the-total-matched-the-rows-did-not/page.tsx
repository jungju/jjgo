import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteTableRowAmounts");

export default function Page() {
  return <NotePage locale="ko" page="noteTableRowAmounts" />;
}
