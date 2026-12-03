import {
    DirectionalLight, Group, HemisphereLight, MathUtils, Mesh, MeshStandardMaterial,
    OrthographicCamera, Scene, TorusGeometry, Vector2, WebGLRenderer,
} from 'three';

const ringShapes = [
    {radius: 2.52, tube: 0.16, color: '#b193cb', x: 0.28, y: 0.38, z: 0, tilt: 0.82, turn: -0.42},
    {radius: 2.11, tube: 0.19, color: '#dc9db6', x: -0.70, y: -0.43, z: 0.35, tilt: -0.76, turn: 0.36},
    {radius: 1.53, tube: 0.13, color: '#93bea9', x: 0.72, y: -0.18, z: -0.36, tilt: 0.62, turn: 0.78},
    {radius: 0.85, tube: 0.095, color: '#d9ad98', x: 2.03, y: 1.60, z: 0.18, tilt: -0.68, turn: -0.64},
];

export function mountProjectRings(canvas: HTMLCanvasElement, section: HTMLElement) {
    const renderer = new WebGLRenderer({canvas, alpha: true, antialias: true});
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 45);
    camera.position.z = 16;
    const field = new Group();
    const rings = ringShapes.map(({radius, tube, color}) => new Mesh(
        new TorusGeometry(radius, tube, 24, 100),
        new MeshStandardMaterial({color, roughness: 0.38, metalness: 0.12}),
    ));
    field.add(...rings);
    scene.add(field, new HemisphereLight('#fff8f1', '#6a5677', 1.75));

    const key = new DirectionalLight('#fff7ed', 2.35);
    key.position.set(-4, 6, 8);
    const rim = new DirectionalLight('#eee0ff', 1.25);
    rim.position.set(6, -2, 4);
    scene.add(key, rim);

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = new Vector2();
    const tilt = new Vector2();
    let visible = false;
    let paused = false;
    let contextLost = false;
    let frame: number | undefined;
    let previous: number | undefined;
    let elapsed = 0;

    function draw() {
        field.rotation.x = tilt.y * 0.28;
        field.rotation.y = tilt.x * 0.36;
        rings.forEach((ring, index) => {
            const shape = ringShapes[index];
            const phase = elapsed * (0.36 + index * 0.04) + index * 1.4;
            ring.position.set(shape.x, shape.y + Math.sin(phase) * 0.14, shape.z);
            ring.rotation.set(shape.tilt + Math.sin(phase) * 0.18, shape.turn + Math.sin(phase * 0.8) * 0.15, index * 0.23);
        });
        renderer.render(scene, camera);
    }

    function tick(now: number) {
        const delta = previous === undefined ? 0 : Math.min((now - previous) / 1000, 0.05);
        previous = now;
        elapsed += delta;
        tilt.lerp(pointer, 1 - Math.exp(-5 * delta));
        draw();
        frame = requestAnimationFrame(tick);
    }

    function updatePlayback() {
        if (visible && !paused && !motionPreference.matches && !contextLost) {
            if (frame === undefined) frame = requestAnimationFrame(tick);
        } else if (frame !== undefined) {
            cancelAnimationFrame(frame);
            frame = undefined;
            previous = undefined;
        }
    }

    function resize() {
        const {clientWidth: width, clientHeight: height} = section;
        if (!width || !height || contextLost) return;
        const aspect = width / height;
        const worldWidth = Math.max(6, 7.6 * aspect);
        const worldHeight = worldWidth / aspect;
        camera.left = -worldWidth / 2;
        camera.right = worldWidth / 2;
        camera.top = worldHeight / 2;
        camera.bottom = -worldHeight / 2;
        camera.updateProjectionMatrix();
        field.position.set(worldWidth * 0.27, -worldHeight * 0.29, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(width, height, false);
        draw();
        section.dataset.ringsReady = '';
    }

    function movePointer(event: PointerEvent) {
        if (event.pointerType === 'touch') return;
        const {left, top, width, height} = section.getBoundingClientRect();
        if (!width || !height) return;
        pointer.set(
            MathUtils.clamp((event.clientX - left) / width * 2 - 1, -1, 1),
            MathUtils.clamp(1 - (event.clientY - top) / height * 2, -1, 1),
        );
    }

    function resetPointer() {
        pointer.set(0, 0);
    }

    function loseContext(event: Event) {
        event.preventDefault();
        contextLost = true;
        delete section.dataset.ringsReady;
        updatePlayback();
    }

    function restoreContext() {
        contextLost = false;
        resize();
        updatePlayback();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(section);
    section.addEventListener('pointermove', movePointer);
    section.addEventListener('pointerleave', resetPointer);
    motionPreference.addEventListener('change', updatePlayback);
    canvas.addEventListener('webglcontextlost', loseContext);
    canvas.addEventListener('webglcontextrestored', restoreContext);
    resize();

    return {
        setVisible(nextVisible: boolean) {
            visible = nextVisible;
            if (!visible) resetPointer();
            updatePlayback();
        },
        setPaused(nextPaused: boolean) {
            paused = nextPaused;
            updatePlayback();
        },
        dispose() {
            visible = false;
            updatePlayback();
            observer.disconnect();
            section.removeEventListener('pointermove', movePointer);
            section.removeEventListener('pointerleave', resetPointer);
            canvas.removeEventListener('webglcontextlost', loseContext);
            canvas.removeEventListener('webglcontextrestored', restoreContext);
            motionPreference.removeEventListener('change', updatePlayback);
            delete section.dataset.ringsReady;
            for (const ring of rings) {
                ring.geometry.dispose();
                ring.material.dispose();
            }
            renderer.dispose();
        },
    };
}
