import {contactEmail, contactEmailHref} from '../../contact';
import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import './Projects.scss';

type ProjectsSectionProps = {
    id: string;
    title: string;
    children: ReactNode;
};

export function ProjectsSection({id, title, children}: ProjectsSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const ringsRef = useRef<ReturnType<typeof import('./projectRingsScene').mountProjectRings>>(undefined);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        const canvas = canvasRef.current;
        if (!section || !canvas) return;

        if (!window.WebGL2RenderingContext || !window.IntersectionObserver || !window.ResizeObserver) return;

        let visible = false;
        let loading = false;
        let cancelled = false;

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            ringsRef.current?.setVisible(visible);
            if (!visible || loading) return;

            loading = true;
            import('./projectRingsScene').then(({mountProjectRings}) => {
                if (cancelled) return;
                ringsRef.current = mountProjectRings(canvas, section);
                ringsRef.current?.setVisible(visible);
            }).catch(() => {
                // The static background remains available without WebGL.
            });
        });
        observer.observe(section);

        return () => {
            cancelled = true;
            observer.disconnect();
            ringsRef.current?.dispose();
            ringsRef.current = undefined;
        };
    }, []);

    function toggleMotion() {
        ringsRef.current?.setPaused(!paused);
        setPaused(!paused);
    }

    return (
        <section className="projects" id={id} aria-labelledby={`${id}-title`} ref={sectionRef}>
            <div className="projects__still" aria-hidden="true"/>
            <canvas className="projects__rings" ref={canvasRef} aria-hidden="true"/>
            <h2 className="projects__title" id={`${id}-title`}>{title}</h2>
            <div className="projects__grid">
                {children}
            </div>
            <footer className="projects__footer">
                <button type="button" className="projects__motion" onClick={toggleMotion}>
                    {paused ? 'Play animation' : 'Pause animation'}
                </button>
                <a className="projects__email" href={contactEmailHref}>
                    {contactEmail}
                </a>
            </footer>
        </section>
    );
}
