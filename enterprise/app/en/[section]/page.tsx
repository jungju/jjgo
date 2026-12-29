import { Detail } from "../../detail";
import {
  staticSections,
  type DetailProps,
  checkSection,
  pageMeta,
} from "../../site-spec";
export const dynamicParams = false;
export function generateStaticParams() {
  return staticSections();
}
export async function generateMetadata({ params }: DetailProps) {
  return pageMeta("en", checkSection((await params).section));
}
export default async function Page({ params }: DetailProps) {
  return <Detail locale="en" section={checkSection((await params).section)} />;
}
