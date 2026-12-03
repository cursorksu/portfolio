import {contactEmail, contactEmailHref} from '../../contact';
import './About.scss';
import {AboutLines} from './AboutLines';

export function About() {
    return (
        <section className="about" id="about" aria-labelledby="about-title">
            <AboutLines/>
            <h2 className="about__title" id="about-title">Hi, there!</h2>
            <div className="about__content">
                <div className="about__photo" aria-hidden="true">
                    OS
                </div>
                <div className="about__copy">
                    <h3>I am Oksana Salohubova</h3>
                    <p>Frontend Software Engineer with 7 years of professional experience building scalable web applications, enterprise platforms, and data-driven solutions.</p>
                    <p>I specialize in React, TypeScript, and modern frontend architecture, with hands-on experience in Vue, Node.js, Azure, AWS, and Firebase.</p>
                    <p>Throughout my career, I have worked on international projects involving business intelligence, CRM systems, complex data visualization, and reusable component libraries.</p>
                    <p>I combine technical expertise with a creative approach, focusing on performance, maintainability, and intuitive user experiences.</p>
                    <p>Based in Amsterdam, Netherlands. Open to remote and hybrid opportunities.</p>
                </div>
                <a className="e-mail" href={contactEmailHref}>
                    {contactEmail}
                </a>

            </div>
        </section>
    );
}
