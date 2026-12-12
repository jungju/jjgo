import { NotePage, noteMetadata } from "../../../notes/notes-pages";

export const metadata = noteMetadata("en", "noteCopyBeforeMask");

export default function Page() {
  return <NotePage locale="en" page="noteCopyBeforeMask" />;
}
