import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { SITE_URL } from "@/lib/site";
import { projectHref } from "@/lib/projects";
import { CASE_STUDIES } from "@/lib/case-studies";
import { markdownFor, MARKDOWN_PATHS } from "@/lib/markdown";
import { contact, profile, projects, search, skills } from "@/lib/api";
import { MCP_SERVER_NAME, MCP_SERVER_VERSION, WEBMCP_TOOLS } from "@/lib/mcp";

// A small, read-only, unauthenticated MCP server (Streamable HTTP) over the
// portfolio's public content — nothing here isn't already on the website.
// The structured tools return the same objects as the JSON API (lib/api.ts),
// so MCP, /api/v1 and /openapi.json can't disagree.
// Tools never return the phone number; contact goes through email and
// /contact. Rate-limited per IP (per instance) to keep it a public courtesy,
// not a load target.

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;
const text = (t: string) => ({ content: [{ type: "text" as const, text: t }] });
const json = (data: unknown) => ({
  content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
  structuredContent: data as Record<string, unknown>,
});

const handler = createMcpHandler(
  (server) => {
    server.registerTool(
      "get_profile",
      {
        title: "Get profile",
        description:
          "Who Shreyansh Kumar Singh is: one-paragraph summary, role, location, current employer and start date, education, availability, areas of expertise and profile links. Use this first for any question about him.",
        inputSchema: z.object({}),
        annotations: READ_ONLY,
      },
      async () => json(profile()),
    );

    server.registerTool(
      "list_projects",
      {
        title: "List projects",
        description:
          "The thirteen independent projects (slug, name, domain, one-line description, stack, case-study URL, source URL when public). Pass a slug to get_project for the full case study.",
        inputSchema: z.object({}),
        annotations: READ_ONLY,
      },
      async () => json(projects()),
    );

    server.registerTool(
      "get_project",
      {
        title: "Get project case study",
        description:
          "Full case study for one project as markdown: the problem, what he built, the hardest decision and why, the result, key facts and stack. Slugs come from list_projects.",
        inputSchema: z.object({
          slug: z.enum(CASE_STUDIES.map((c) => c.slug) as [string, ...string[]]).describe("Project slug from list_projects"),
        }),
        annotations: READ_ONLY,
      },
      async ({ slug }) => text(markdownFor(projectHref(slug)) ?? `No project with slug "${slug}".`),
    );

    server.registerTool(
      "get_experience",
      {
        title: "Get professional experience",
        description:
          "His production work at RamanByte Pvt. Ltd. (Pune) since January 2023 plus independent freelance client delivery (FloraCare) as markdown: the Classroom+ platform, PIBM journal portal, Dada Udyogini apps, Vidur Industry Connect, FloraCare botanical storefront, how the work runs, and the stack.",
        inputSchema: z.object({}),
        annotations: READ_ONLY,
      },
      async () => text(markdownFor("/experience") ?? ""),
    );

    server.registerTool(
      "get_skills",
      {
        title: "Get skills",
        description: "Skills grouped by area (applied AI, back end, front end, data, mobile, 3D, security, cloud, languages), each with the project that evidences it.",
        inputSchema: z.object({}),
        annotations: READ_ONLY,
      },
      async () => json(skills()),
    );

    server.registerTool(
      "search_site",
      {
        title: "Search the portfolio",
        description:
          "Keyword search across FAQ answers, project case studies and technical notes. Returns the best-matching passages with their URLs. Good for questions like 'has he built RAG?' or 'how does Nythera avoid false positives?'.",
        inputSchema: z.object({
          query: z.string().min(2).max(200).describe("Words to look for"),
          limit: z.number().int().min(1).max(10).default(5).describe("Maximum results"),
        }),
        annotations: READ_ONLY,
      },
      async ({ query, limit }) => json(search(query, limit ?? 5)),
    );

    server.registerTool(
      "get_contact",
      {
        title: "Get contact details",
        description:
          "How to reach Shreyansh Kumar Singh: email address and the contact page (which has call and WhatsApp buttons), plus location and availability. The phone number is intentionally not exposed to automated clients.",
        inputSchema: z.object({}),
        annotations: READ_ONLY,
      },
      async () => json(contact()),
    );

    // every page's markdown view as a readable resource
    for (const path of MARKDOWN_PATHS) {
      const uri = `${SITE_URL}${path === "/" ? "/index" : path}.md`;
      server.registerResource(
        path === "/" ? "home" : path.slice(1).replace(/\//g, "-"),
        uri,
        { title: path === "/" ? "Home" : path, mimeType: "text/markdown", description: `Markdown view of ${SITE_URL}${path}` },
        async (u) => ({ contents: [{ uri: u.href, mimeType: "text/markdown", text: markdownFor(path) ?? "" }] }),
      );
    }
  },
  {
    serverInfo: { name: MCP_SERVER_NAME, version: MCP_SERVER_VERSION },
    instructions:
      "Read-only portfolio of Shreyansh Kumar Singh, AI & full-stack engineer in Pune, India. Start with get_profile; use list_projects then get_project for case studies; search_site for specific questions. Cite page URLs from results.",
    experimental_webMcp: { tools: WEBMCP_TOOLS },
  },
);

// --- a small per-IP rate limit (fixed window, per serverless instance) ---
const WINDOW_MS = 60_000;
const LIMIT = 60;
const hits = new Map<string, { n: number; reset: number }>();

async function limited(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || h.reset < now) hits.set(ip, { n: 1, reset: now + WINDOW_MS });
  else if (++h.n > LIMIT) {
    return new Response(JSON.stringify({ error: "rate_limited" }), {
      status: 429,
      headers: { "Content-Type": "application/json", "Retry-After": String(Math.ceil((h.reset - now) / 1000)) },
    });
  }
  if (hits.size > 5000) hits.clear();
  return handler(req);
}

export { limited as GET, limited as POST, limited as DELETE };
