import ContentPage, { buildContentMetadata } from "@/components/ContentPage";
import { getContentPage } from "@/content";

const data = getContentPage("geometric-modern-pools")!;
export const metadata = buildContentMetadata(data);

export default function GeometricModernPoolsPage() {
  return <ContentPage data={data} />;
}
