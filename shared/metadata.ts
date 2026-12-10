import { pages, siteName } from "./site";
import { products, projects } from "./work";

export const publicRoutes: Record<string, readonly [string, string]> = {
  ...pages,
  ...Object.fromEntries(
    products.map(
      product =>
        ["/products/" + product.slug, [product.title, product.summary]] as const
    )
  ),
  ...Object.fromEntries(
    projects.map(
      project =>
        [
          "/portfolio/" + project.slug,
          [project.title + " Case Study", project.summary],
        ] as const
    )
  ),
};

export function getMetadata(route: string) {
  if (!Object.hasOwn(publicRoutes, route)) return undefined;
  const [title, description] = publicRoutes[route];
  return {
    title: route === "/" ? siteName + " | " + title : title + " | " + siteName,
    description,
  };
}
