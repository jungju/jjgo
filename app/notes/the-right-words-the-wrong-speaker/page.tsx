import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteSpeakerAttribution");

export default function Page() {
  return <NotePage locale="ko" page="noteSpeakerAttribution" />;
}
