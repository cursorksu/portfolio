import './ScreenPager.css';

type Screen = {
    id: string;
    title: string;
};

export function ScreenPager({screens, activeIndex}: {screens: readonly Screen[]; activeIndex: number}) {
    const previous = screens[activeIndex - 1];
    const next = screens[activeIndex + 1];

    return (
        <nav className="screen-pager" aria-label="Portfolio sections">
            <a
                className="screen-pager__arrow screen-pager__arrow--up"
                href={previous ? `#${previous.id}` : undefined}
                aria-label={previous ? `Previous section: ${previous.title}` : 'Previous section'}
                aria-disabled={!previous}
            />
            <ol>
                {screens.map(({id, title}, index) => (
                    <li key={id}>
                        <a
                            className="screen-pager__dot"
                            href={`#${id}`}
                            aria-label={title}
                            aria-current={index === activeIndex ? 'location' : undefined}
                        >
                            <span className="screen-pager__label" aria-hidden="true">{title}</span>
                        </a>
                    </li>
                ))}
            </ol>
            <a
                className="screen-pager__arrow screen-pager__arrow--down"
                href={next ? `#${next.id}` : undefined}
                aria-label={next ? `Next section: ${next.title}` : 'Next section'}
                aria-disabled={!next}
            />
        </nav>
    );
}
