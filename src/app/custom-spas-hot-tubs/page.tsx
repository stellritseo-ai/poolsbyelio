import ContentPage, { buildContentMetadata } from "@/components/ContentPage";
import { getContentPage } from "@/content";

const data = getContentPage("custom-spas-hot-tubs")!;
export const metadata = buildContentMetadata(data);

export default function CustomSpasHotTubsPage() {
  return <ContentPage data={data} />;
}
