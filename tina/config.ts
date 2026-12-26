import { defineConfig, type TinaField } from "tinacms";

const branch =
  process.env.GITHUB_REF_NAME ||
  process.env.TINA_BRANCH ||
  "main";

const postFields: TinaField[] = [
  {
    type: "string",
    name: "title",
    label: "Title",
    isTitle: true,
    required: true,
  },
  {
    type: "datetime",
    name: "date",
    label: "Date",
    required: true,
  },
  {
    type: "boolean",
    name: "draft",
    label: "Draft",
  },
  {
    type: "string",
    name: "author",
    label: "Author",
  },
  {
    type: "string",
    name: "summary",
    label: "Summary",
    ui: {
      component: "textarea",
    },
  },
  {
    type: "boolean",
    name: "toc",
    label: "Show Table of Contents",
  },
  {
    type: "string",
    name: "tags",
    label: "Tags",
    list: true,
  },
  {
    type: "string",
    name: "series",
    label: "Series",
    list: true,
  },
  {
    type: "rich-text",
    name: "body",
    label: "Body",
    isBody: true,
  },
];

const defaultPostItem = () => ({
  date: new Date().toISOString(),
  draft: true,
  author: "Admiral Rulankor",
  toc: false,
  tags: [],
  series: [],
});

const basePath = (process.env.PAGES_BASE_PATH || "").replace(/^\/+|\/+$/g, "");

export default defineConfig({
  branch,
  clientId: process.env.TINA_CLIENT_ID || process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,

  build: {
    outputFolder: "admin",
    publicFolder: "static",
    basePath,
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "static",
    },
  },
  search: {
    tina: {
      indexerToken: process.env.TINA_SEARCH_TOKEN,
      stopwordLanguages: ["eng"],
      fuzzyEnabled: true,
    },
    indexBatchSize: 100,
    maxSearchIndexFieldLength: 200,
  },
  schema: {
    collections: [
      {
        name: "stories",
        label: "Stories",
        path: "content/stories",
        format: "md",
        match: {
          exclude: "**/_index",
        },
        defaultItem: defaultPostItem,
        fields: postFields,
      },
      {
        name: "lore",
        label: "Lore",
        path: "content/lore",
        format: "md",
        match: {
          exclude: "**/_index",
        },
        defaultItem: defaultPostItem,
        fields: postFields,
      },
      {
        name: "articles",
        label: "Articles",
        path: "content/articles",
        format: "md",
        match: {
          exclude: "**/_index",
        },
        defaultItem: defaultPostItem,
        fields: postFields,
      },
      {
        name: "notes",
        label: "Notes",
        path: "content/notes",
        format: "md",
        match: {
          exclude: "**/_index",
        },
        defaultItem: defaultPostItem,
        fields: postFields,
      },
      {
        name: "pages",
        label: "Pages",
        path: "content",
        format: "md",
        match: {
          include: "about",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
      },
      {
        name: "recommended",
        label: "Recommended",
        path: "data",
        format: "yaml",
        match: { include: "recommended" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          {
            type: "object",
            name: "items",
            label: "Links",
            list: true,
            openFormOnCreate: true,
            ui: {
              itemProps: (item) => ({ label: item?.title || "New link" }),
            },
            fields: [
              { type: "string", name: "title", label: "Link text", required: true },
              {
                type: "string",
                name: "url",
                label: "URL",
                description: "Use https:// for external links or a site path like lore/.",
                required: true,
              },
              {
                type: "string",
                name: "description",
                label: "Description",
                description: "Optional text shown below the link in the homepage sidebar.",
                ui: { component: "textarea" },
              },
            ],
          },
        ],
      },
      {
        name: "startHere",
        label: "Start Here",
        path: "data",
        format: "yaml",
        match: {
          include: "start_here",
        },
        ui: {
          allowedActions: {
            create: false,
            delete: false,
          },
        },
        fields: [
          {
            type: "object",
            name: "items",
            label: "Posts",
            list: true,
            openFormOnCreate: true,
            ui: {
              itemProps: (item) => {
                const postPath = typeof item?.post === "string" ? item.post : "";
                return {
                  label: postPath
                    ? postPath.replace(/^content\//, "").replace(/\.md$/, "")
                    : "Select a post",
                };
              },
            },
            fields: [
              {
                type: "reference",
                name: "post",
                label: "Post",
                collections: ["stories", "lore", "articles", "notes"],
                ui: {
                  optionComponent: (props, _internalSys) => {
                    const title = typeof props?.title === "string" ? props.title : "";
                    return title
                      ? `${title} (${_internalSys.filename})`
                      : _internalSys.filename;
                  },
                },
              },
            ],
          },
        ],
      },
    ],
  },
});
