import { Document, metadataFor } from "@/components/Document";

export const metadata = metadataFor("ar");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="ar">{children}</Document>;
}
