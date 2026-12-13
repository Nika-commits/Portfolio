import { SimpleIcon } from "#/components/Home/Skills";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "#/components/ui/accordion.tsx";
import { Badge } from "#/components/ui/badge.tsx";
import { Separator } from "#/components/ui/separator";
import {
    siAndroid,
    siFirebase,
    siJetpackcompose,
    siKotlin,
    siXml,
} from "simple-icons";

const work = [
    {
        title: "Structured Android learning path",
        detail: "Started with a roadmap covering Java, Kotlin, XML layouts, Jetpack Compose, and modern Android practices. This gave me the fundamentals (Activities, Fragments, lifecycles) before building anything real, so I understood why the framework behaves the way it does.",
    },
    {
        title: "E-commerce app built from Figma designs",
        detail: "Built a marketplace-style e-commerce app by translating Figma designs into screens using both XML Views and Jetpack Compose. Working in both toolkits showed me the tradeoffs: XML is still everywhere in existing codebases, while Compose makes state-driven UI far simpler to reason about.",
    },
    {
        title: "MVVM architecture",
        detail: "Structured the app with MVVM: ViewModels hold screen state and logic, repositories handle data access, and the UI only observes state. This kept screens thin, survived configuration changes like rotation, and made the data layer replaceable.",
    },
    {
        title: "ASP.NET Core REST API and Retrofit integration",
        detail: "Developed the REST API endpoints in ASP.NET Core and consumed them from the app with Retrofit and Kotlin Coroutines. Building both sides meant I could design endpoints around what the app actually needed and debug problems end to end, from request to response model to UI.",
    },
    {
        title: "Payment SDK integration (eSewa and Khalti)",
        detail: "Integrated the eSewa and Khalti Android SDKs in a test environment to implement and test payment workflows: initiating a payment, handling success and failure callbacks, and verifying the result rather than trusting the client alone.",
    },
];

const learned = [
    "How Android apps are structured using Activities, Fragments, layouts, and their lifecycles.",
    "How Kotlin and Coroutines simplify asynchronous programming and keep network calls off the main thread.",
    "How to build responsive UIs with XML and Jetpack Compose while translating real Figma designs into screens.",
    "How to integrate REST APIs with Retrofit, including network requests, data models, and error handling.",
    "How to organize Android projects with MVVM and repositories so they stay maintainable as they grow.",
    "How third-party payment SDKs work, and why payments need server-side verification.",
];

export default function AndroidDeveloperIntern() {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-start">
                <h3 className="text-sm md:text-base font-semibold">
                    Android Developer Intern
                </h3>
                <div className="flex justify-end items-start rounded hover:cursor-pointer hover:scale-110 transform-gpu transition-transform duration-300">
                    <img
                        src="/Icons/why-esewa.webp"
                        alt="eSewa"
                        className="h-8 rounded"
                        onClick={() => window.open("https://www.esewa.com.np", "_blank")}
                    />
                </div>
            </div>

            <p className="text-muted-foreground text-xs md:text-sm">
                eSewa is part of F1Soft Group, a group of IT companies based in
                Nepal. It is the most used digital wallet in Nepal, serving over
                10 million users. During this internship. I
                built an Android e-commerce application end to end, from Figma
                designs to a working app backed by my own API and payment flows.
            </p>

            <Separator className="my-4 md:my-6" />

            <div className="flex flex-wrap items-center gap-4">
                {[siKotlin, siAndroid, siJetpackcompose, siXml, siFirebase].map(
                    (icon) => (
                        <span key={icon.title} className="flex gap-2 items-end">
                            <SimpleIcon icon={icon} />
                        </span>
                    ),
                )}
            </div>

            <Separator className="my-4 md:my-6" />

            <Accordion type="single" className="w-full border" collapsible>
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
