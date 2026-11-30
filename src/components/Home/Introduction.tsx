import UnderlineWrapper from "./UnderlineWrapper";

const textStyle =
    "text-xs md:text-xs lg:text-sm text-left text-muted-foreground font-medium leading-relaxed";
const textSizeHighlight = `${textStyle} text-foreground` as const;

export default function Introduction() {
    return (
        <article className="flex flex-col items-start justify-start gap-4">
            <h1 className="text-sm font-extrabold">
                Hi, 👋🏽
            </h1>

            <p className={textStyle}>
                I am a <Highlight>Full-stack Software Engineer</Highlight>
                {" "}focused on backend architecture and frontend-backend
                integration. I previously worked as a{" "}
                <Highlight>Frontend Developer</Highlight>
                {" at "}
                <Highlight href="https://restobrain.ai/">
                    RestoBrain AI
                </Highlight>
                , where I migrated 30+ dashboard pages to TypeScript and
                TanStack libraries, and interned as an{" "}
                <Highlight>Android Developer</Highlight>
                {" at "}
                <Highlight href="https://esewa.com.np/">
                    eSewa
                </Highlight>
                {" "}working with Kotlin, Jetpack Compose, and XML Views.
            </p>

            <p className={textStyle}>
                My main stack is ASP.NET Core, FastAPI, and TypeScript, with
                PostgreSQL and Supabase for data. I have built and deployed
                an ML-backed wholesale platform and a payments-integrated
                Android app. Outside of work, I am exploring system design
                and Go.
            </p>

            <p className={textStyle}>
                I am currently open to <Highlight>backend</Highlight>
                {" and "}
                <Highlight>full-stack</Highlight>
                {" "}roles.
            </p>
        </article>
    );
}
interface HighlightProps {
    children: React.ReactNode;
    href?: string;
}

function Highlight({ children, href }: HighlightProps) {
    return (
        <UnderlineWrapper
            href={href}
            className={textSizeHighlight}
        >
            {children}
        </UnderlineWrapper>
    );
}
