import {ProjectsSection} from './ProjectsSection';
import './CodeExamples.scss';

const examples = [
    {
        cover: 'pokedex',
        title: 'Pokédex',
        years: '2018',
        category: 'Take-home assignment',
        description: 'A playful React take-home exercise that pulls Pokémon data from PokéAPI into a browsable catalog.',
        stack: 'React · TypeScript · REST API',
        github: 'https://github.com/cursorksu/pokemon',
        demo: 'https://cursorksu.github.io/pokemon/',
    },
    {
        cover: 'presentcard',
        title: 'PresentCard',
        years: '2025',
        category: 'Personal web app',
        description: 'A family card with a photo carousel, music and a gallery. Includes Google sign-in, exchange-rate lookups and AI finance tips.',
        stack: 'Vue 3 · Firebase · Cloud Functions · OpenAI',
        github: 'https://github.com/cursorksu/presentcard',
        demo: 'https://presentcard-3ed05.web.app/',
    },
    {
        cover: 'lessons',
        title: 'Kids Spiritual Universe',
        years: '2020–2026',
        category: 'Personal education project',
        description: 'A platform for Sunday school teachers with lesson materials, AI-assisted authoring and semantic search.',
        stack: 'React · Redux Toolkit · Ant Design · Firebase Cloud Functions · OpenAI',
        github: 'https://github.com/cursorksu/kids-spiritual-univerce',
        demo: 'https://lessons-ksu.web.app/',
        githubNote: 'Public access unavailable',
    },
];

export function CodeExamples() {
    return (
        <ProjectsSection id="code-examples" title="Code Examples">
            {examples.map(({cover, title, years, category, description, stack, github, demo, githubNote}) => (
                <article className="projects__project" key={title}>
                    <div className={`code-examples__cover code-examples__cover--${cover}`} aria-hidden="true">
                        <span/>
                        <span/>
                        <span/>
                    </div>
                    <h3>{title}</h3>
                    <p className="projects__role">
                        <span>{category}</span>
                        <span>{years}</span>
                    </p>
                    <p className="code-examples__description">{description}</p>
                    <p className="code-examples__stack">{stack}</p>
                    <div className="projects__links">
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${title} on GitHub${githubNote ? `, ${githubNote.toLowerCase()}` : ''}`}
                        >
                            GitHub{githubNote && <span className="code-examples__access"> ({githubNote.toLowerCase()})</span>}
                        </a>
                        <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={`${title} live demo`}>Live Demo</a>
                    </div>
                </article>
            ))}
        </ProjectsSection>
    );
}
