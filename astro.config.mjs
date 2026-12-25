// @ts-check
import { copyFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import starlight from "@astrojs/starlight";
import starlightVersions from "starlight-versions";
import starlightLlmsTxt from "starlight-llms-txt";
import starlightImageZoom from "starlight-image-zoom";
import starlightLinksValidator from "starlight-links-validator";

/**
 * Parses trailing `{#custom-id}` syntax in Markdown headings so Docusaurus
 * explicit anchor IDs work natively in Astro + Starlight.
 */
function remarkCustomHeadingIds() {
  /** @param {any} tree */
  return function transformer(tree) {
    /** @param {any} node */
    function walk(node) {
      if (node.type === "heading" && Array.isArray(node.children) && node.children.length > 0) {
        const last = node.children[node.children.length - 1];
        if (last.type === "text" && typeof last.value === "string") {
          const match = last.value.match(/\s*\{#([A-Za-z0-9_-]+)\}\s*$/);
          if (match) {
            last.value = last.value.slice(0, match.index);
            node.data = node.data || {};
            node.data.hProperties = {
              ...(node.data.hProperties || {}),
              id: match[1],
            };
          }
        }
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) walk(child);
      }
    }
    walk(tree);
  };
}

// Optional sub-path deployment (for example PR previews at /pr-preview/pr-1/).
const base = `/${(process.env.BASE_PATH ?? "").replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");

/**
 * Prefixes root-relative `href`/`src`/`poster` URLs in Markdown and MDX with
 * the configured `base`, so content links keep working under a sub-path.
 * @param {string} basePath
 */
function rehypeBaseUrl(basePath) {
  const prefix = basePath.replace(/\/$/, "");
  const attributes = new Set(["href", "src", "poster"]);
  /** @param {unknown} value */
  const isRootRelative = (value) =>
    typeof value === "string" && value.startsWith("/") && !value.startsWith("//") &&
    !value.startsWith(`${prefix}/`);
  return function transformer(/** @type {any} */ tree) {
    if (!prefix) return;
    /** @param {any} node */
    function walk(node) {
      if (node.type === "element" && node.properties) {
        for (const name of attributes) {
          if (isRootRelative(node.properties[name])) {
            node.properties[name] = prefix + node.properties[name];
          }
        }
      } else if (node.type === "raw" && typeof node.value === "string") {
        node.value = node.value.replace(
          /(\s(?:href|src|poster)=["'])\/(?!\/)/g,
          (_, start) => `${start}${prefix}/`,
        );
      } else if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") {
        for (const attr of node.attributes ?? []) {
          if (attr.type !== "mdxJsxAttribute" || !attributes.has(attr.name)) continue;
          if (isRootRelative(attr.value)) {
            attr.value = prefix + attr.value;
          } else if (attr.value?.type === "mdxJsxAttributeValueExpression") {
            // Handle simple string-literal expressions such as src={"/video/a.mp4"}.
            const expression = attr.value.data?.estree?.body?.[0]?.expression;
            if (expression?.type === "Literal" && isRootRelative(expression.value)) {
              expression.value = prefix + expression.value;
              expression.raw = JSON.stringify(expression.value);
              attr.value.value = expression.raw;
            }
          }
        }
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) walk(child);
      }
    }
    walk(tree);
  };
}

/**
 * `@astrojs/sitemap` (added by Starlight) only writes `sitemap-index.xml`.
 * Copy it to `sitemap.xml` so the conventional URL also works on static hosting.
 * @returns {import("astro").AstroIntegration}
 */
function sitemapAlias() {
  return {
    name: "sitemap-alias",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        await copyFile(new URL("sitemap-index.xml", dir), new URL("sitemap.xml", dir));
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: "https://docs.connxio.com",
  base,
  trailingSlash: "always",
  markdown: {
    processor: unified({
      remarkPlugins: [remarkCustomHeadingIds],
      rehypePlugins: [[rehypeBaseUrl, base]],
    }),
  },
  integrations: [
    starlight({
      title: "Connxio Documentation",
      plugins: [
        starlightVersions({
          current: {
            label: "2.5.0",
            redirect: "root",
          },
          versions: [
            {
              slug: "2.0.0",
              label: "2.0.0",
              redirect: "root",
            },
          ],
        }),
        starlightLlmsTxt(),
        starlightImageZoom(),
        starlightLinksValidator({
          // Scalar API reference pages are custom (non-Starlight) pages that can't be validated.
          exclude: [`${base}reference/`, `${base}reference/**/*`],
        }),
        // Registered after starlight-versions so it doesn't warn about existing
        // overrides; our PageTitle renders its VersionNotice itself, and our
        // Search applies the version filter itself.
        {
          name: "connxio-version-overrides",
          hooks: {
            "config:setup"({ updateConfig, config }) {
              updateConfig({
                components: {
                  ...config.components,
                  PageTitle: "./src/components/PageTitle.astro",
                  Search: "./src/components/Search.astro",
                },
              });
            },
          },
        },
      ],
      logo: {
        dark: "./src/assets/connxio-logo-dark.svg",
        light: "./src/assets/connxio-logo-light.svg",
        alt: "Connxio",
        replacesTitle: true,
      },
      favicon: "/favicon.ico",
      customCss: ["./src/custom.css"],
      components: {
        Header: "./src/components/Header.astro",
        Footer: "./src/components/Footer.astro",
        Sidebar: "./src/components/Sidebar.astro",
      },
      sidebar: [
        {
          label: "Get started",
          collapsed: false,
          items: [
            { label: "Home", slug: "" },
            { label: "Getting started", slug: "integrations/getting-started" },
            { label: "Moving to actions", slug: "integrations/move-to-actions" },
          ],
        },
        {
          label: "Integrations",
          collapsed: false,
          items: [
            {
              label: "Security configurations",
              collapsed: true,
              items: [
                {
                  label: "Overview",
                  slug: "integrations/security-configurations",
                  attrs: { "data-group-link": "true" },
                },
                { label: "HTTP", slug: "integrations/security-configurations/http" },
                { label: "Archeo", slug: "integrations/security-configurations/archeo" },
                { label: "SFTP", slug: "integrations/security-configurations/sftp" },
                { label: "FTP", slug: "integrations/security-configurations/ftp" },
                { label: "Connection string", slug: "integrations/security-configurations/connection-string" },
                { label: "Databricks", slug: "integrations/security-configurations/databricks" },
                { label: "Azure Credential", slug: "integrations/security-configurations/azure-credential" },
                { label: "Event Hub", slug: "integrations/security-configurations/event-hub" },
                { label: "Email", slug: "integrations/security-configurations/email" },
                { label: "Dataverse", slug: "integrations/security-configurations/dataverse" },
              ],
            },
            { label: "Code components", slug: "integrations/code-components" },
            { label: "Triggering interval", slug: "integrations/triggering-interval" },
            { label: "Encoding", slug: "integrations/encoding" },
            { label: "Logging", slug: "integrations/logging" },
            { label: "Metadata", slug: "integrations/metadata" },
            { label: "Rules", slug: "integrations/rules" },
            { label: "Retry", slug: "integrations/retry" },
          ],
        },
        {
          label: "Triggers",
          collapsed: true,
          items: [
            { label: "Triggers", slug: "triggers", attrs: { "data-group-link": "true" } },
            { label: "General settings", slug: "triggers/general-settings" },
            { label: "API", slug: "triggers/api" },
            { label: "HTTP", slug: "triggers/http" },
            {
              label: "Azure Storage",
              collapsed: false,
              items: [
                {
                  label: "Azure Blob",
                  slug: "triggers/azure-storage/azure-blob",
                  attrs: { "data-parent-href": "true" },
                },
                { label: "Azure File Share", slug: "triggers/azure-storage/azure-file-share" },
                { label: "Azure Queue", slug: "triggers/azure-storage/azure-queue" },
                { label: "Azure Table", slug: "triggers/azure-storage/azure-table" },
              ],
            },
            { label: "Email", slug: "triggers/email" },
            { label: "Azure Event Grid", slug: "triggers/event-grid" },
            { label: "Azure Event Hub", slug: "triggers/event-hub" },
            { label: "Event Streams", slug: "triggers/event-stream" },
            { label: "GraphQL", slug: "triggers/graphql" },
            { label: "Azure Service Bus", slug: "triggers/service-bus" },
            { label: "FTP and SFTP", slug: "triggers/sftp" },
            { label: "Time Trigger", slug: "triggers/time-trigger" },
          ],
        },
        {
          label: "Actions",
          collapsed: true,
          items: [
            { label: "Actions", slug: "actions", attrs: { "data-group-link": "true" } },
            { label: "General settings", slug: "actions/general-settings" },
            { label: "Script", slug: "actions/script" },
            { label: "Code transformation", slug: "actions/code-transformation" },
            { label: "Batching", slug: "actions/batching" },
            { label: "Splitting", slug: "actions/splitting" },
            { label: "Scope", slug: "actions/scope" },
            { label: "Format conversion", slug: "actions/format-conversion" },
            { label: "Prettify", slug: "actions/prettify" },
            { label: "Delay", slug: "actions/delay" },
            { label: "Terminate", slug: "actions/terminate" },
            { label: "Log", slug: "actions/log" },
            { label: "Discard", slug: "actions/discard" },
            { label: "Redirect", slug: "actions/redirect" },
            {
              label: "Azure Storage",
              collapsed: false,
              items: [
                {
                  label: "Azure Blob",
                  slug: "actions/azure-storage/azure-blob",
                  attrs: { "data-parent-href": "true" },
                },
                { label: "Azure File Share", slug: "actions/azure-storage/azure-file-share" },
                { label: "Azure Queue", slug: "actions/azure-storage/azure-queue" },
                { label: "Azure Table", slug: "actions/azure-storage/azure-table" },
              ],
            },
            { label: "Dataverse", slug: "actions/dataverse" },
            { label: "Email", slug: "actions/email" },
            { label: "GraphQL", slug: "actions/graphql" },
            { label: "HTTP", slug: "actions/http" },
            { label: "Azure Service Bus", slug: "actions/service-bus" },
            { label: "FTP and SFTP", slug: "actions/sftp" },
          ],
        },
        {
          label: "Connxio macro language",
          collapsed: true,
          items: [
            { label: "Introduction", slug: "cxmal/connxio-macro-language" },
            {
              label: "Macros",
              collapsed: true,
              items: [
                { label: "Data collection", slug: "cxmal/macros/datacollection" },
                { label: "Date", slug: "cxmal/macros/date" },
                { label: "File", slug: "cxmal/macros/file" },
                { label: "Filename", slug: "cxmal/macros/filename" },
                { label: "GUID", slug: "cxmal/macros/guid" },
                { label: "Interchange ID", slug: "cxmal/macros/interchange" },
                { label: "Metadata", slug: "cxmal/macros/metadata" },
                { label: "Status event", slug: "cxmal/macros/statusevent" },
                { label: "User-defined properties", slug: "cxmal/macros/userdefinedproperties" },
              ],
            },
            {
              label: "Pipes",
              collapsed: true,
              items: [
                { label: "Array", slug: "cxmal/pipes/array" },
                { label: "Date", slug: "cxmal/pipes/date" },
                { label: "Error", slug: "cxmal/pipes/error" },
                { label: "Null", slug: "cxmal/pipes/null" },
                { label: "String", slug: "cxmal/pipes/string" },
              ],
            },
          ],
        },
        {
          label: "Connxio portal",
          collapsed: true,
          items: [
            { label: "Introduction", slug: "connxio-portal" },
            { label: "API keys", slug: "connxio-portal/apikeys" },
            { label: "Custom APIs", slug: "connxio-portal/custom-api" },
            { label: "Testing", slug: "connxio-portal/testing" },
            { label: "Failures", slug: "connxio-portal/failures" },
            { label: "Templates", slug: "connxio-portal/templates" },
            { label: "Environment variables", slug: "connxio-portal/environment-variables" },
            { label: "User management", slug: "connxio-portal/user-management" },
          ],
        },
        {
          label: "Interacting with Connxio",
          collapsed: true,
          items: [
            { label: "Introduction", slug: "interaction/introduction" },
            { label: "Connxio API", slug: "interaction/api" },
            { label: "MCP server", slug: "interaction/mcp" },
            {
              label: "Connxio NuGet",
              collapsed: true,
              items: [
                { label: "Introduction", slug: "interaction/nuget/introduction" },
                { label: "Connxio API", slug: "interaction/nuget/connxio-api" },
                { label: "Service Bus", slug: "interaction/nuget/service-bus" },
                { label: "Azure Storage Blob", slug: "interaction/nuget/azure-blob" },
              ],
            },
            { label: "Resending API", slug: "interaction/resending-api" },
            { label: "Wrapper", slug: "interaction/wrappers" },
          ],
        },
      ],
    }),
    sitemapAlias(),
  ],
});
