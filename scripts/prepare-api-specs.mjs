import { mkdir, writeFile } from "node:fs/promises";

const serverUrl = "https://api.connxio.com";
const outputDirectory = new URL("../public/openapi/", import.meta.url);
const methods = [
  "get",
  "put",
  "post",
  "delete",
  "options",
  "head",
  "patch",
  "trace",
];

async function downloadSpec(version) {
  const source = `https://app-cx-dt-ratchet-api.azurewebsites.net/swagger/v${version}/swagger.yaml`;
  const response = await fetch(source, { signal: AbortSignal.timeout(60_000) });
  if (!response.ok) {
    throw new Error(
      `Failed to download API v${version}: HTTP ${response.status}`,
    );
  }

  const spec = Bun.YAML.parse(await response.text());
  if (!spec?.openapi?.startsWith("3.") || !spec.paths) {
    throw new Error(
      `API v${version} did not return a valid OpenAPI 3 specification`,
    );
  }

  spec.servers = [{ url: serverUrl }];
  const normalizeSecurity = (security) =>
    security?.map((requirement) =>
      Object.fromEntries(
        Object.entries(requirement).map(([name, scopes]) => [
          name === "Connxio-API-Key" ? "Connxio-Api-Key" : name,
          scopes,
        ]),
      ),
    );
  if (spec.security) spec.security = normalizeSecurity(spec.security);

  const publicPaths = {};
  for (const [route, pathItem] of Object.entries(spec.paths)) {
    const publicRoute = route.replace(/^\/api(?=\/|$)/, "") || "/";
    if (Object.hasOwn(publicPaths, publicRoute)) {
      throw new Error(`API v${version} has duplicate public path ${publicRoute}`);
    }
    publicPaths[publicRoute] = pathItem;
  }
  spec.paths = publicPaths;

  for (const pathItem of Object.values(spec.paths)) {
    if (pathItem.servers) pathItem.servers = [{ url: serverUrl }];
    for (const method of methods) {
      if (pathItem[method]?.security) {
        pathItem[method].security = normalizeSecurity(pathItem[method].security);
      }
      if (pathItem[method]?.servers) pathItem[method].servers = [{ url: serverUrl }];
    }
  }
  return { version, content: JSON.stringify(spec, null, 2) + "\n" };
}

try {
  const specs = await Promise.all([1, 2, 3].map(downloadSpec));
  await mkdir(outputDirectory, { recursive: true });
  for (const { version, content } of specs) {
    await writeFile(new URL(`v${version}.json`, outputDirectory), content);
  }
  console.log(
    `Prepared API v1, v2 and v3 specifications with server ${serverUrl}`,
  );
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
