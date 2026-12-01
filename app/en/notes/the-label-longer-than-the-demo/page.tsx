import { NotePage, noteMetadata } from "../../../notes/notes-pages";

export const metadata = noteMetadata("en", "noteLongLabel");

export default function Page() {
  return <NotePage locale="en" page="noteLongLabel" />;
}
