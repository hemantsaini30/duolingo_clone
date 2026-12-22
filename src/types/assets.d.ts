// Lets TypeScript understand `import logo from "@/assets/images/logo.png"`
// Metro turns an imported image into a numeric asset id, accepted by both Image and expo-image.
declare module "*.png" {
  const source: number;
  export default source;
}

declare module "*.jpg" {
  const source: number;
  export default source;
}
