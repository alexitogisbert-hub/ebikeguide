import { Cookies, metadata as meta } from "@/views/Cookies";

export const metadata = meta("en");

export default function Page() {
  return <Cookies lang="en" />;
}
