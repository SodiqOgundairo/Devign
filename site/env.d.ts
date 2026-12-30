/// <reference types="vite/client" />

declare module "*?doc" {
  const doc: import("./routes").Doc;
  export default doc;
}

declare module "@fontsource/*";
