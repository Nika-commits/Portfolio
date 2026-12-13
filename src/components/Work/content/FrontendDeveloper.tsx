import { SimpleIcon } from "#/components/Home/Skills.tsx";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "#/components/ui/accordion.tsx";
import { Badge } from "#/components/ui/badge.tsx";
import { Separator } from "#/components/ui/separator";
import {
    siCypress,
    siReact,
    siReacthookform,
    siTanstack,
    siTypescript,
} from "simple-icons";

const screenshots = [
    { src: "https://gqtuuqsgkyffgcpbfltk.supabase.co/storage/v1/object/public/Portfolio/main-dashboard.webp", alt: "Main dashboard" },
    { src: "https://gqtuuqsgkyffgcpbfltk.supabase.co/storage/v1/object/public/Portfolio/calendar%20(1).webp", alt: "Calendar" },
    { src: "https://gqtuuqsgkyffgcpbfltk.supabase.co/storage/v1/object/public/Portfolio/deals.webp", alt: "Deals" },
    { src: "https://gqtuuqsgkyffgcpbfltk.supabase.co/storage/v1/object/public/Portfolio/anouncement.webp", alt: "Announcements" },
];

const work = [
    {
        title: "Legacy JavaScript to TypeScript migration",
        detail: "Migrated 30+ dashboard pages and components from an untyped JavaScript codebase to TypeScript with React, TanStack libraries, and React Hook Form. I migrated page by page rather than rewriting everything, typing API responses and component props first so bugs showed up at compile time instead of in production. The result was safer refactors and far fewer runtime surprises from unexpected data shapes.",
    },
    {
        title: "API contracts and DTOs with the backend team",
        detail: "Worked with backend developers to define request and response shapes (DTOs) before building UI against them. When the frontend and backend disagreed about a field name, type, or nullability, we settled it in the contract rather than patching around it in components. This cut integration back-and-forth and kept the data layer predictable.",
    },
    {
        title: "State management: server state vs client state",
        detail: "Split state by where it lives. TanStack Query handles anything that comes from the API (caching, stale times, invalidation after mutations), while Zustand and React Context hold client-only state such as UI preferences and cross-component dashboard state. Keeping these separate avoided duplicating server data in global stores and reduced redundant API requests.",
    },
    {
        title: "Complex, validated forms",
        detail: "Built multi-field dashboard forms with React Hook Form and Zod. Each form has a single Zod schema that drives both validation and the TypeScript types, so the form values, error messages, and payload sent to the API can't drift apart. Validation runs before submission, so invalid data never reaches the backend.",
    },
    {
        title: "Testing with Cypress",
        detail: "Wrote Cypress component tests for reusable UI pieces and end-to-end tests for critical dashboard workflows. Component tests catch regressions in isolated behavior quickly, while E2E tests confirm that real user flows work across routing, data fetching, and forms.",
    },
    {
        title: "Reusable components and routing",
        detail: "Developed reusable React components shared across admin and client dashboards, and built data-driven pages with TanStack Router and TanStack Query using file-based and nested routes.",
    },
];

const learned = [
    "Designing reusable component architectures and organizing frontend codebases for long-term maintainability.",
    "Managing server state, query caching, cache invalidation, and synchronization between client and server data.",
    "Building complex, type-safe forms with schema-driven validation and predictable form state.",
    "Structuring applications with file-based routing, nested routes, and integrated data-fetching.",
    "Writing maintainable component and end-to-end tests that validate real application workflows.",
    "Why API contracts matter, and how clear collaboration between frontend and backend prevents bugs.",
];

export default function FrontendDeveloper() {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-start">
                <h3 className="text-sm md:text-base font-semibold">
                    Junior Frontend Developer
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
                After joining as an intern, I was offered a full-time role at Resto Brain, where I worked on the advanced frontend of
                production admin and client dashboards.
            </p>

            <Separator className="my-4 md:my-6" />

            <div className="flex flex-wrap items-center gap-4">
                {[siTypescript, siReact, siTanstack, siCypress, siReacthookform].map(
                    (icon) => (
                        <span key={icon.title} className="flex gap-2 items-end">
                            <SimpleIcon icon={icon} />
                        </span>
                    ),
                )}
            </div>

            <Separator className="my-4 md:my-6" />

            <Accordion type="single" className="w-full border" collapsible>
                <AccordionItem value="screenshots" className="bg-transparent">
                    <AccordionTrigger className="hover:no-underline [&>svg]:size-6!">
                        <Badge className="h-6 rounded-sm">Screenshots</Badge>
                    </AccordionTrigger>
                    <AccordionContent className="h-auto">
                        <div className="bg-muted space-y-2 rounded-[10px] p-2">
                            {screenshots.map((s) => (
                                <img
                                    key={s.src}
                                    src={s.src}
                                    alt={s.alt}
                                    className="w-full rounded-[7px] object-cover"
                                />
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>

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
