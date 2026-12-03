import {ProjectsSection} from './ProjectsSection';
import {portfolioImages} from './portfolioImages';

const experience = [
    {
        company: 'Publicis Groupe',
        image: portfolioImages.publicis,
        years: '2023–2026',
        role: 'Front-end Engineer',
        project: 'Insights / Analyze',
        description: 'Built analytics interfaces that brought together Tableau, Power BI and cloud data services.',
        website: 'https://www.publicisgroupe.com/en',
        linkedin: 'https://www.linkedin.com/company/publicis-groupe/',
    },
    {
        company: 'Andersen Lab',
        image: portfolioImages.andersen,
        years: '2021–2023',
        role: 'Front-end Developer',
        project: 'CRM systems',
        description: 'Developed features and reusable components across several projects, primarily CRM systems built on a microservices architecture.',
        website: 'https://andersenlab.com/',
        linkedin: 'https://www.linkedin.com/company/andersen-softwaredev/',
    },
    {
        company: 'Base Blocks',
        image: portfolioImages.baseBlocks,
        years: '2019–2021',
        role: 'JavaScript Developer',
        project: 'Reflow & Komposer',
        description: 'Built user interfaces for Reflow’s materials exchange and Komposer’s 3D animation editor. Worked with Node.js and Three.js across client projects.',
        website: 'https://baseblocks.tech/',
        linkedin: 'https://www.linkedin.com/company/base-blocks/',
    },
];

export function Projects() {
    return (
        <ProjectsSection id="experience" title="Work Experience">
            {experience.map(({company, image, years, role, project, description, website, linkedin}) => (
                <article className="projects__project" key={company}>
                    <img className="projects__image" src={image} alt={`${company} homepage`} loading="lazy" decoding="async"/>
                    <h3>{company}</h3>
                    <p className="projects__role">
                        <span>{role}</span>
                        <span>{years}</span>
                    </p>
                    <h4>{project}</h4>
                    <p>{description}</p>
                    <div className="projects__links">
                        <a href={website} target="_blank" rel="noopener noreferrer" aria-label={`${company} website`}>Website</a>
                        <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${company} on LinkedIn`}>LinkedIn</a>
                    </div>
                </article>
            ))}
        </ProjectsSection>
    );
}
