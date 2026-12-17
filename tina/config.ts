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
    name: "startHere",
    label: "Pin to Start here",
  },
  {
    type: "number",
    name: "startHereWeight",
    label: "Start here order",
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
  startHere: false,
  startHereWeight: 0,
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
    ],
  },
});
