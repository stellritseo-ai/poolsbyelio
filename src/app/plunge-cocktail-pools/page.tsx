import ContentPage, { buildContentMetadata } from "@/components/ContentPage";
import { getContentPage } from "@/content";

const data = getContentPage("plunge-cocktail-pools")!;
export const metadata = buildContentMetadata(data);

export default function PlungeCocktailPoolsPage() {
  return <ContentPage data={data} />;
}
