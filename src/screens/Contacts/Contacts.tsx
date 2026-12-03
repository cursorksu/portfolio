import {contactEmail, contactEmailHref} from '../../contact';
import deskPhoto from '../../asets/contact-desk.jpg';
import './Contacts.scss';

const contacts = [
    {label: 'Email', value: contactEmail, href: contactEmailHref},
    {label: 'Phone', value: '+380 95 513 75 32', href: 'tel:+380955137532'},
    {label: 'Telegram', value: '@Salogubova', href: 'https://t.me/Salogubova', external: true},
    {label: 'LinkedIn', value: 'Oksana Salohubova', href: 'https://www.linkedin.com/in/oksana-salohubova/', external: true},
    {label: 'GitHub', value: '@cursorksu', href: 'https://github.com/cursorksu', external: true},
];

export function Contacts() {
    return (
        <section className="contacts" id="contacts" aria-labelledby="contacts-title">
            <h2 className="contacts__title" id="contacts-title">Work With Me</h2>
            <p className="contacts__intro">Have a project in mind? Let’s talk.</p>
            <div className="contacts__content">
                <img
                    className="contacts__photo"
                    src={deskPhoto}
                    alt=""
                    width={1586}
                    height={992}
                    loading="lazy"
                />
                <dl className="contacts__list">
                    {contacts.map(({label, value, href, external}) => (
                        <div className="contacts__row" key={label}>
                            <dt>{label}</dt>
                            <dd>
                                <a
                                    href={href}
                                    target={external ? '_blank' : undefined}
                                    rel={external ? 'noopener noreferrer' : undefined}
                                >
                                    {value}
                                </a>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
