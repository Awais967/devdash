import Guide from "./Guide";
import * as data from "../Data/moreGuides";

// Ek hi component 8 guides banata hai (MySQL, TypeScript, Tailwind, Git, GitHub, Next.js, Firebase, Postman)
// Tailwind ke cards (tw: true) live Result dikhate hain, baqi sab code + Terminal output.
const makeGuide = (cfg) => {
    const cats = cfg.categories.map((c) => ({
        ...c,
        tags: c.tags.map((t) => ({ noPreview: !t.tw, lang: cfg.lang, ...t })),
    }));

    const extra = cfg.intro && (
        <div className="hg-card">
            <div className="hg-card-head">
                <h3>{cfg.intro.title}</h3>
            </div>
            <p className="hg-what">{cfg.intro.text}</p>
            <ul className="hg-list">
                {cfg.intro.bullets.map((b) => (
                    <li key={b}>{b}</li>
                ))}
            </ul>
        </div>
    );

    return function TopicGuide() {
        return (
            <Guide
                id={cfg.id}
                title={cfg.title}
                accent={cfg.accent}
                tag={cfg.tag}
                unit="topics"
                lead={cfg.lead}
                starter={cfg.starter}
                starterTitle={cfg.starterTitle}
                starterText={cfg.starterText}
                starterLang={cfg.starterLang}
                extra={extra}
                categories={cats}
                mistakes={cfg.mistakes}
                practice={cfg.practice}
            />
        );
    };
};

export const MysqlGuide = makeGuide(data.mysql);
export const TypescriptGuide = makeGuide(data.typescript);
export const TailwindGuide = makeGuide(data.tailwind);
export const GitGuide = makeGuide(data.git);
export const GithubGuide = makeGuide(data.github);
export const NextGuide = makeGuide(data.nextjs);
export const FirebaseGuide = makeGuide(data.firebase);
export const PostmanGuide = makeGuide(data.postman);