import { SimpleIcon } from "#/components/Home/Skills";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "#/components/ui/accordion.tsx";
import { Badge } from "#/components/ui/badge.tsx";
import { CopyCode } from "#/components/ui/copy-code.tsx";
import { Separator } from "#/components/ui/separator";
import { siReact, siTanstack, siTypescript } from "simple-icons";

const codeExample = `// TanStack Query cache deduplication pattern
const { data: dashboardData } = useQuery({
  queryKey: ["dashboard", clientId],
  queryFn: () => fetchDashboardMetrics(clientId),
  staleTime: 1000 * 60 * 5, // 5 minutes
});`;

const work = [
    {
        title: "Recreating pages from Figma designs",
        detail: "My first tasks were rebuilding web pages from Figma designs with React and TypeScript. This is where I learned to read a design properly: spacing, typography, hierarchy, and how a layout should behave at different screen sizes, not just how it looks in one frame.",
    },
    {
        title: "Reusable components in a production dashboard",
        detail: "Contributed to production dashboard pages by building reusable components. It was my first time working inside an existing codebase, so I followed its conventions and structure, and made changes without breaking things (as much I could atlest).",
    },
    {
        title: "Server-state caching with TanStack Query",
        detail: "Used TanStack Query to cache API data, key queries by ID, and set stale times, which cut redundant API calls. This was my first time to managing server state in a real product.",
    },
    {
        title: "Form validation with React Hook Form and Zod",
        detail: "Built dashboard forms with React Hook Form and validated them with Zod schemas, so inputs were checked against a defined shape before anything was sent to the API.",
    },
];

const learned = [
    "How to design components with a clean UI and UX while keeping them reusable and maintainable.",
    "How to read and contribute to an existing codebase without breaking things.",
    "That server state and client state are different problems, and why a dedicated tool like TanStack Query exists.",
    "How API contracts affect frontend design.",
];

export default function FrontendDeveloperIntern() {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-start">
                <h3 className="text-sm md:text-base font-semibold">
                    Frontend Developer Intern
                </h3>
                <div className="dark:bg-primary py-1 px-2 rounded hover:cursor-pointer hover:scale-110 transform-gpu transition-transform duration-300">
                    <img
                        src="/Icons/restobrain.webp"
                        alt="Resto Brain"
                        className="h-5"
                        onClick={() => window.open("https://restobrain.ai", "_blank")}
                    />
                </div>
            </div>

            <p className="text-muted-foreground text-xs md:text-sm">
                Resto Brain is an Australia-based startup that builds SaaS products
                for restaurant and business owners, ranging from POS systems to
                business management dashboards.
            </p>

            <Separator className="my-4 md:my-6" />

            <div className="flex flex-wrap items-center gap-4">
                {[siTypescript, siReact, siTanstack].map((icon) => (
                    <span key={icon.title} className="flex gap-2 items-end">
                        <SimpleIcon icon={icon} />
                    </span>
                ))}
            </div>

            <Separator className="my-4 md:my-6" />

            <span className="text-sm md:text-base font-semibold px-2 py-6">
                What I learnt on Day 1
            </span>

            <CopyCode code={codeExample} />

            <p className="text-muted-foreground text-xs py-2">
                This was one of the first real patterns I had to understand on the
                job. I had never used TanStack Query before, so I learned it from
                scratch. Keying queries to a specific ID and configuring stale times
                is how I learned to cache API data and stop the frontend from
                hammering the API on every render, and also how to invalidate the
                cache when needed.
            </p>

            <Accordion type="single" className="p-2 w-full border" collapsible>
                <AccordionItem value="what-i-did" className="bg-transparent border-b last:border-b-0">
                    <AccordionTrigger className="hover:no-underline [&>svg]:size-6!">
                        <Badge className="h-6 rounded-sm">What I Did</Badge>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 text-xs md:text-sm">
                        {work.map((w) => (
                            <div key={w.title}>
                                <h4 className="font-medium">{w.title}</h4>
                                <p className="text-muted-foreground mt-1">{w.detail}</p>
                            </div>
                        ))}
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="what-i-learned" className="bg-transparent border-b last:border-b-0">
                    <AccordionTrigger className="hover:no-underline [&>svg]:size-6!">
                        <Badge className="h-6 rounded-sm">What I Learned</Badge>
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="text-muted-foreground list-inside list-disc space-y-3 text-xs md:text-sm">
                            {learned.map((l) => (
                                <li key={l}>{l}</li>
                            ))}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
