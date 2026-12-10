import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteExtractionScope");

export default function Page() {
  return <NotePage locale="ko" page="noteExtractionScope" />;
}
