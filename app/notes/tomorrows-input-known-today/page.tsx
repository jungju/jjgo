import { NotePage, noteMetadata } from "../notes-pages";

export const metadata = noteMetadata("ko", "noteForecastAvailability");

export default function Page() {
  return <NotePage locale="ko" page="noteForecastAvailability" />;
}
