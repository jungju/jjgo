import { NotePage, noteMetadata } from "../../../notes/notes-pages";

export const metadata = noteMetadata("en", "noteForecastAvailability");

export default function Page() {
  return <NotePage locale="en" page="noteForecastAvailability" />;
}
