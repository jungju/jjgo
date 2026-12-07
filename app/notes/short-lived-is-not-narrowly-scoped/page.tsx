import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteCredentialScope");

export default function Page() {
  return <NotePage locale="ko" page="noteCredentialScope" />;
}
