import {contactEmail, contactEmailHref} from '../../contact';
import './Hero.scss';

export function Hero() {
    return (
        <header className="hero" id="home">
            <div className="hero__companion" aria-hidden="true"/>
            <h1 className="hero__title">
        <span>
          Professional<br/>
          Portfolio
        </span>
            </h1>
            <div className={'name'}>Oksana Salohubova<br/>
                Full-Stack Engineer
            </div>

            <a className="e-mail" href={contactEmailHref}>
                {contactEmail}
            </a>
        </header>
    );
}
