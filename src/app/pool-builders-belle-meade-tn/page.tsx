import ContentPage, { buildContentMetadata } from "@/components/ContentPage";
import { getContentPage } from "@/content";

const data = getContentPage("pool-builders-belle-meade-tn")!;
export const metadata = buildContentMetadata(data);

export default function PoolBuildersBelleMeadePage() {
  return <ContentPage data={data} />;
}
