import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteStagedMerge");

export default function Page() {
  return <NotePage locale="ko" page="noteStagedMerge" />;
}
