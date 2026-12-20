import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteAssetBoundary");

export default function Page() {
  return <NotePage locale="ko" page="noteAssetBoundary" />;
}
