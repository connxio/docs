import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "doc",
      id: "connxio-api",
    },
    {
      type: "category",
      label: "Code components",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-codecomponents",
          label: "List all code components",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "put-api-v-3-codecomponents",
          label: "Upsert a code component",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "get-api-v-3-codecomponents-id",
          label: "Find the newest code component by id",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "delete-api-v-3-codecomponents-id",
          label: "Delete code component by id",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "get-api-v-3-codecomponents-id-versions",
          label: "List all code components versions by id",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "put-api-v-3-codecomponents-id-deprecate",
          label: "Deprecate a code component by id",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "put-api-v-3-codecomponents-id-updatename",
          label: "Update code component name by id",
          className: "api-method put",
        },
      ],
    },
    {
      type: "category",
      label: "Environment variables",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-environmentvariables",
          label: "List all environment variables",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "put-api-v-3-environmentvariables",
          label: "Upsert an environment variable",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "get-api-v-3-environmentvariables-id",
          label: "Find environment variable by id",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "delete-api-v-3-environmentvariables-id",
          label: "Deletes environment variable by id",
          className: "api-method delete",
        },
      ],
    },
    {
      type: "category",
      label: "Error",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-error-subscription",
          label: "Lists a page of persisted errors for the current subscription.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-error-interchange-interchange-id",
          label: "Gets the persisted error for one interchange identifier.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-error-integration-integration-id",
          label: "Lists a page of persisted errors for one integration in the current subscription.",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Integrations",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-integrations",
          label: "List all action-based integrations",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "post-api-v-3-integrations",
          label: "Upsert an action-based integration",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "get-api-v-3-integrations-id",
          label: "Find action-based integration by id",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "put-api-v-3-integrations-id",
          label: "Update an action-based integration by id",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "delete-api-v-3-integrations-id",
          label: "Delete integration by id",
          className: "api-method delete",
        },
      ],
    },
    {
      type: "category",
      label: "Messages",
      items: [
        {
          type: "doc",
          id: "post-api-v-3-messages-integration-id",
          label: "Sends a single message to Connxio",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "post-api-v-3-messages-integration-id-batch",
          label: "Sends a batch of messages to Connxio",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "post-api-v-3-messages-integration-id-eventgrid",
          label: "Sends an Event Grid message to Connxio.",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Performance",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-performance-company",
          label: "Lists a page of performance metrics for the current company.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-performance-subscription",
          label: "Lists a page of performance metrics for the current subscription.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-performance-interchange-interchange-id",
          label: "Gets the performance metric for one interchangeId.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-performance-integration-integration-id",
          label: "Lists performance metrics for one integration.",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Schemas",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-schemas",
          label: "List metadata for the latest version of all schemas",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "put-api-v-3-schemas",
          label: "Create a schema or upload a new version",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "get-api-v-3-schemas-id",
          label: "Find the newest schema by id",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "delete-api-v-3-schemas-id",
          label: "Delete a schema and all of its versions",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "get-api-v-3-schemas-id-versions",
          label: "List all schema versions by id",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-schemas-id-versions-schema-version-content",
          label: "Get the JSON content for a schema version",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "put-api-v-3-schemas-id-deprecate",
          label: "Deprecate a schema version",
          className: "api-method put",
        },
      ],
    },
    {
      type: "category",
      label: "Security configurations",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-securityconfigs",
          label: "List all security configurations",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "put-api-v-3-securityconfigs",
          label: "Upsert a security configuration",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "get-api-v-3-securityconfigs-id",
          label: "Find security configuration by id",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "delete-api-v-3-securityconfigs-id",
          label: "Deletes security configuration by id",
          className: "api-method delete",
        },
      ],
    },
    {
      type: "category",
      label: "Subscriptions",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-subscriptions",
          label: "List all subscriptions",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-subscriptions-current",
          label: "Get current subscription",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "TestFiles",
      items: [
        {
          type: "doc",
          id: "post-api-v-3-testgroups-group-id-files-integration-id",
          label: "Upload or replace a file using a raw text body or a single multipart file.",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "get-api-v-3-testgroups-group-id-files-integration-id",
          label: "Get uploaded test file metadata.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-testgroups-group-id-files-integration-id-content",
          label: "Download the uploaded test file.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "post-api-v-3-integrations-integration-id-testfile",
          label: "Upload or replace an integration's standalone test file using a raw body or a single multipart file.",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "get-api-v-3-integrations-integration-id-testfile",
          label: "Get uploaded standalone test file metadata.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-integrations-integration-id-testfile-content",
          label: "Download an integration's standalone test file.",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "TestGroups",
      items: [
        {
          type: "doc",
          id: "get-api-v-3-testgroups",
          label: "List test groups in the current subscription.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "post-api-v-3-testgroups",
          label: "Create a test group. Assertions map integration IDs to node IDs and CxMaL expressions.",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "get-api-v-3-testgroups-group-id",
          label: "Get one test group, including its assertions and latest run ID.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "put-api-v-3-testgroups-group-id",
          label: "Replace a test group's name, integrations, and assertions.",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "delete-api-v-3-testgroups-group-id",
          label: "Delete a test group and clean retained run history.",
          className: "api-method delete",
        },
      ],
    },
    {
      type: "category",
      label: "TestRuns",
      items: [
        {
          type: "doc",
          id: "post-api-v-3-testgroups-group-id-testruns",
          label: "Validate all required files, then submit a run and return its metadata without waiting for completion.",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "get-api-v-3-testgroups-group-id-testruns",
          label: "List a page of run history, newest first. Fetch a run by ID for its evaluated status and results.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-testgroups-group-id-testruns-run-id",
          label: "Wait up to 60 seconds for results. Return 202 if still running or 200 for a completed test outcome.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "post-api-v-3-integrations-integration-id-testruns",
          label: "Submit a standalone test using the integration's saved test file. Returns metadata after submission.",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "get-api-v-3-integrations-integration-id-testruns",
          label: "List a page of run history, newest first. Fetch a run by ID for its evaluated status and results.",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "get-api-v-3-integrations-integration-id-testruns-run-id",
          label: "Wait up to 60 seconds for results. Return 202 if still running or 200 for a completed test outcome.",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Triggers",
      items: [
        {
          type: "doc",
          id: "post-api-v-3-triggers-integration-id",
          label: "Manually trigger an integration's inbound adapter",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
