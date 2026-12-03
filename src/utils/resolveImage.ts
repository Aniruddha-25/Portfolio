const imageModules = import.meta.glob("../assets/img/**/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

/** Built URL of a raster image in src/assets/img/, e.g. "projects/unit-converter.webp". SVGs go in sprites. */
export const resolveImage = (path: string) => imageModules[`../assets/img/${path}`] ?? "";
