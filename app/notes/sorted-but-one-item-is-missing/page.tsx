import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteSortMultiplicity");

export default function Page() {
  return <NotePage locale="ko" page="noteSortMultiplicity" />;
}
