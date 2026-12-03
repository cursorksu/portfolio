import khaiLogo from '../../asets/khai-logo.svg';
import './Background.scss';

export function Background() {
    return (
        <section className="background" id="background" aria-labelledby="background-title">
            <h2 className="background__title" id="background-title">Background</h2>
            <div className="background__details">
                <div className="background__education">
                    <h3>Education</h3>
                    <a
                        className="background__university"
                        href="https://khai.edu/en/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={khaiLogo} alt="" width={614} height={288} loading="lazy"/>
                        <span>National Aerospace University “Kharkiv Aviation Institute”</span>
                    </a>
                    <p>Specialist Diploma in Engineering</p>
                    <p>Economist-Manager <span aria-hidden="true">·</span> Average grade 4.6</p>
                </div>
                <div className="background__languages">
                    <h3>Languages</h3>
                    <ul>
                        <li>Ukrainian</li>
                        <li>Russian</li>
                        <li>English <span>B2</span></li>
                    </ul>
                </div>
            </div>
            <div className="background__work">
                <p>Based in Amsterdam, Netherlands</p>
                <p>Prefer remote or hybrid work</p>
            </div>
        </section>
    );
}
