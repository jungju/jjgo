import { NotePage, noteMetadata } from "../../../notes/notes-pages";

export const metadata = noteMetadata("en", "noteScreenPoint");

export default function Page() {
  return <NotePage locale="en" page="noteScreenPoint" />;
}
