import { NotePage, noteMetadata } from "../../../notes/notes-pages";

export const metadata = noteMetadata("en", "noteLayerOrder");

export default function Page() {
  return <NotePage locale="en" page="noteLayerOrder" />;
}
