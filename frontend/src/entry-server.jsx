// Pré-renderização: gera o HTML de cada página no build (scripts/prerender.js).
// Assim o Google e os robôs das IAs (que em geral não executam JavaScript)
// recebem o conteúdo completo, e não uma página vazia.
import { Writable } from "node:stream";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router";
import { AppRoutes, Providers } from "./App";

export { getPageMeta, PRERENDER_PATHS, INDEXABLE_PATHS, absoluteUrl, OG_IMAGE } from "./seo/meta";
export { getPageSchema, buildLlmsTxt } from "./seo/schema";

const streamToString = (stream) =>
  new Promise((resolve, reject) => {
    let html = "";
    stream.pipe(
      new Writable({
        write(chunk, _encoding, callback) {
          html += chunk.toString();
          callback();
        },
        final(callback) {
          resolve(html);
          callback();
        },
      })
    );
    stream.on("error", reject);
  });

export const render = async (url) => {
  const helmetContext = {};
  const { prelude } = await prerenderToNodeStream(
    <Providers helmetContext={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </Providers>
  );
  return streamToString(prelude);
};
