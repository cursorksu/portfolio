import {useEffect, useRef} from 'react';

export function AboutLines() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const section = canvas?.parentElement;
        if (!canvas || !section || !window.WebGL2RenderingContext) return;

        let cancelled = false;
        let dispose: (() => void) | undefined;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            import('./aboutLinesScene').then(({mountAboutLines}) => {
                if (!cancelled) dispose = mountAboutLines(canvas, section);
            }).catch(() => {
                // The site's background remains visible if WebGL is unavailable.
            });
        }, {rootMargin: '200px'});
        observer.observe(section);

        return () => {
            cancelled = true;
            observer.disconnect();
            dispose?.();
        };
    }, []);

    return <canvas ref={canvasRef} className="about__lines" aria-hidden="true"/>;
}
