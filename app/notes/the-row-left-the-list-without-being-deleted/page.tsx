import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteQueryMembership");

export default function Page() {
  return <NotePage locale="ko" page="noteQueryMembership" />;
}
