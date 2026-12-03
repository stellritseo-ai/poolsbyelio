import ContentPage, { buildContentMetadata } from "@/components/ContentPage";
import { getContentPage } from "@/content";

const data = getContentPage("lap-pools")!;
export const metadata = buildContentMetadata(data);

export default function LapPoolsPage() {
  return <ContentPage data={data} />;
}
