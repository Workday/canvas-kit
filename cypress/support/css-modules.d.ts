// Vite compiles `*.module.css` files into an object of generated class names.
declare module '*.module.css' {
  const classNames: Readonly<Record<string, string>>;
  export default classNames;
}
