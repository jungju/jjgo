import { NotePage, noteMetadata } from "../../../notes/notes-pages";

export const metadata = noteMetadata("en", "noteCredentialScope");

export default function Page() {
  return <NotePage locale="en" page="noteCredentialScope" />;
}
