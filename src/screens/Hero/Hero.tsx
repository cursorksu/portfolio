import {contactEmail, contactEmailHref} from '../../contact';
import './Hero.scss';

export function Hero() {
    return (
        <header className="hero" id="home">
            <div className="hero__companion" aria-hidden="true">
                <span className="hero__companion-eye hero__companion-eye--left"/>
                <span className="hero__companion-eye hero__companion-eye--right"/>
                <span className="hero__companion-smile"/>
            </div>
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
