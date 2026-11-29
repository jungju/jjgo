import { NotePage, noteMetadata } from "../../../notes/notes-pages";

export const metadata = noteMetadata("en", "noteLargestFolder");

export default function Page() {
  return <NotePage locale="en" page="noteLargestFolder" />;
}
