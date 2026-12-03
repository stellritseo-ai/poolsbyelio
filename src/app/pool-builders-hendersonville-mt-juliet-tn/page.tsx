import ContentPage, { buildContentMetadata } from "@/components/ContentPage";
import { getContentPage } from "@/content";

const data = getContentPage("pool-builders-hendersonville-mt-juliet-tn")!;
export const metadata = buildContentMetadata(data);

export default function PoolBuildersHendersonvilleMtJulietPage() {
  return <ContentPage data={data} />;
}
