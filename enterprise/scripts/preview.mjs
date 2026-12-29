import { createReadStream } from "node:fs";
import { createServer } from "node:http";
import { pathToFileURL } from "node:url";
import serve from "serve-handler";

const config = {
  public: "out",
  directoryListing: false,
  cleanUrls: true,
  trailingSlash: true,
};
export function previewServer() {
  return createServer((request, response) => {
    // The export is rebuilt in place. Never reuse stale HTML or artwork on localhost.
    response.setHeader("Cache-Control", "no-store");
    // A seek, reload or tab change can cancel a video before the reader
    // reaches EOF. Release its file descriptor on every disconnect.
    serve(request, response, config, {
      createReadStream(filename, options) {
        const file = createReadStream(filename, options);
        file.once("error", (error) => response.destroy(error));
        if (response.destroyed) file.destroy();
        else response.once("close", () => file.destroy());
        return file;
      },
    }).catch((error) => response.destroy(error));
  });
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  previewServer().listen(4371, "127.0.0.1", () =>
    console.log("JJGo  http://127.0.0.1:4371/"),
  );
}
