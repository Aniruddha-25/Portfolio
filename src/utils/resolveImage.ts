const imageModules = import.meta.glob("../assets/img/**/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

/** Built URL of a file in src/assets/img/, e.g. "education/mite-icon.webp". */
export const resolveImage = (path: string) => imageModules[`../assets/img/${path}`] ?? "";
