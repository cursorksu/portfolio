import andersenImage from '../../asets/Andersen.png';
import baseBlocksImage from '../../asets/BaseBlocks.png';
import publicisImage from '../../asets/Publicis.png';
import {ProjectsSection} from './ProjectsSection';

const experience = [
    {
        image: publicisImage,
        company: 'Publicis Groupe',
        years: '2023–2026',
        role: 'Front-end Engineer',
        project: 'Insights / Analyze',
        description: 'Built analytics interfaces that brought together Tableau, Power BI and cloud data services.',
        website: 'https://www.publicisgroupe.com/en',
        linkedin: 'https://www.linkedin.com/company/publicis-groupe/',
    },
    {
        image: andersenImage,
        company: 'Andersen Lab',
        years: '2021–2023',
        role: 'Front-end Developer',
        project: 'CRM systems',
        description: 'Developed features and reusable components across several projects, primarily CRM systems built on a microservices architecture.',
        website: 'https://andersenlab.com/',
        linkedin: 'https://www.linkedin.com/company/andersen-softwaredev/',
    },
    {
        image: baseBlocksImage,
        company: 'Base Blocks',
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
            {experience.map(({image, company, years, role, project, description, website, linkedin}) => (
                <article className="projects__project" key={company}>
                    <img
                        className="projects__image"
                        src={image}
                        alt={`${company} homepage`}
                        width={2256}
                        height={1440}
                        loading="lazy"
                    />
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
