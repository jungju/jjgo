import { NotePage, noteMetadata } from "../../../notes/notes-pages";

export const metadata = noteMetadata("en", "notePidLifetime");

export default function Page() {
  return <NotePage locale="en" page="notePidLifetime" />;
}
