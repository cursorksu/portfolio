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
                    <p>I'm always learning and genuinely curious about how things work. I build web applications
                        with <b>React</b>,<b>Vue</b>, and <b>Node.js</b>, and work with <b>Azure</b>, <b>AWS</b>,
                        and <b>Firebase</b>. <br/>
                        I enjoy solving performance challenges,
                        digging into the details, and finding solutions that make a product faster and more
                        user-friendly.  <br/>
                        I rely on attention to detail, a creative approach, and enthusiasm in my work.</p>
                </div>
                <a className="e-mail" href={contactEmailHref}>
                    {contactEmail}
                </a>

            </div>
        </section>
    );
}
