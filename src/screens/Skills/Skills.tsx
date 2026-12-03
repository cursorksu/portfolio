import {contactEmail, contactEmailHref} from '../../contact';
import technologyIcons from './technology-icons.svg';
import './Skills.scss';

const skillGroups = [
    {
        title: 'Front End',
        skills: ['JavaScript', 'TypeScript', 'React', 'Vue.js', 'Three.js'],
    },
    {
        title: 'Back End & APIs',
        skills: ['Node.js', 'GraphQL', 'REST APIs', 'AI integration', 'Databases'],
    },
    {
        title: 'Cloud',
        skills: ['AWS', 'Azure', 'Firebase'],
    },
    {
        title: 'UI & Styling',
        skills: ['HTML5', 'CSS3', 'Sass / SCSS', 'CSS animation', 'Material UI', 'Vuetify'],
    },
    {
        title: 'Engineering',
        skills: [
            'SPA development / Microservices architecture',
            'Reusable components',
            'Performance optimization',
            'Unit testing',
            'Debugging',
            'Legacy code maintenance',
            'Technical documentation',
            'Agile / Scrum ceremonies',
        ],
    },
    {
        title: 'Design & Tools',
        skills: ['Git', 'Jira', 'Storybook', 'Figma', 'Photoshop'],
    },
];

const icons: Partial<Record<string, string>> = {
    JavaScript: 'javascript',
    React: 'react',
    'Vue.js': 'vuedotjs',
    'Node.js': 'nodedotjs',
    GraphQL: 'graphql',
    Firebase: 'firebase',
    'Sass / SCSS': 'sass',
    Figma: 'figma',
    Git: 'git',
};

export function Skills() {
    return (
        <section className="skills" id="skills" aria-labelledby="skills-title">
            <h2 className="skills__title" id="skills-title">Skills</h2>
            <div className="skills__groups">
                {skillGroups.map(({title, skills}) => (
                    <div className="skills__group" key={title}>
                        <h3>{title}</h3>
                        <ul>
                            {skills.map((skill) => (
                                <li key={skill}>
                                    {icons[skill] && (
                                        <svg className="skills__icon" aria-hidden="true" focusable="false">
                                            <use href={`${technologyIcons}#${icons[skill]}`}/>
                                        </svg>
                                    )}
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <a className="e-mail skills__contact" href={contactEmailHref}>
                {contactEmail}
            </a>
        </section>
    );
}
