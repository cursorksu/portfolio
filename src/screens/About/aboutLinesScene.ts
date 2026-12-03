import {
    BufferGeometry, Group, Line, LineBasicMaterial, MathUtils, Mesh, MeshBasicMaterial,
    PerspectiveCamera, Raycaster, Scene, SphereGeometry, Vector2, Vector3, WebGLRenderer,
} from 'three';

const paths = [
    {color: '#9271b5', points: '0,180 62,116 144,149 208,90 277,112 324,59 401,85'},
    {color: '#557e87', points: '0,231 91,185 141,200 231,154 259,173 347,100'},
    {color: '#bf729f', points: '23,88 94,51 165,108 222,63 313,78 355,24'},
    {color: '#648d72', points: '0,306 74,258 124,284 166,246 258,258 307,190 381,213'},
    {color: '#9271b5', points: '0,396 67,346 137,365 186,313 246,327 296,291'},
    {color: '#bf729f', points: '5,576 80,528 159,551 206,489 274,503 342,442'},
    {color: '#557e87', points: '0,620 67,585 125,610 219,563 263,582 312,528'},
    {color: '#648d72', points: '67,700 153,655 205,677 291,620 368,636 432,577'},
    {color: '#bf729f', points: '800,31 864,82 947,64 992,122 1064,97 1123,153 1200,126'},
    {color: '#9271b5', points: '891,128 937,170 1012,150 1053,214 1132,183 1200,225'},
    {color: '#557e87', points: '961,226 1008,268 1075,247 1158,304 1200,281'},
    {color: '#648d72', points: '953,351 1021,318 1077,372 1153,349 1200,391'},
    {color: '#bf729f', points: '867,493 931,453 987,484 1065,447 1119,493 1200,464'},
    {color: '#648d72', points: '768,548 841,505 906,531 974,503 1026,563 1107,541 1200,596'},
    {color: '#9271b5', points: '674,636 752,589 803,616 868,577 941,611 1005,575 1082,626 1180,610'},
    {color: '#557e87', points: '876,700 943,650 1017,680 1104,646 1167,678 1200,660'},
];

export function mountAboutLines(canvas: HTMLCanvasElement, section: HTMLElement) {
    const context = canvas.getContext('webgl2', {alpha: true, antialias: true});
    if (!context) return;

    const renderer = new WebGLRenderer({canvas, context, alpha: true});
    renderer.setClearColor(0x000000, 0);

    const scene = new Scene();
    const camera = new PerspectiveCamera(40, 1, 0.1, 40);
    camera.position.z = 14;
    camera.updateMatrixWorld();

    const field = new Group();
    const lines = paths.map(({color, points}, lineIndex) => {
        const vertices = points.split(' ').map((point, index) => {
            const [x, y] = point.split(',').map(Number);
            const depth = 1.15 * Math.sin(lineIndex * 1.7 + index * 0.8);
            return new Vector3((x / 1200 - 0.5) * 10, (0.5 - y / 700) * 10, depth);
        });
        return new Line(
            new BufferGeometry().setFromPoints(vertices),
            new LineBasicMaterial({color, transparent: true, opacity: 0.48, depthWrite: false}),
        );
    });
    field.add(...lines);
    scene.add(field);

    const marker = new Mesh(
        new SphereGeometry(0.06, 10, 8),
        new MeshBasicMaterial({color: '#a05f9f', transparent: true, opacity: 0.85, depthTest: false}),
    );
    marker.visible = false;
    scene.add(marker);

    const pointer = new Vector2();
    const raycaster = new Raycaster();
    raycaster.params.Line = {threshold: 0.11};
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pointerInside = false;
    let highlighted: Line<BufferGeometry, LineBasicMaterial> | undefined;
    let frame: number | undefined;

    function scheduleRender() {
        if (frame === undefined) frame = requestAnimationFrame(render);
    }

    function render() {
        frame = undefined;
        const interactive = pointerInside && !reducedMotion.matches;
        const targetX = interactive ? pointer.y * -0.10 : 0;
        const targetY = interactive ? pointer.x * 0.13 : 0;
        field.rotation.x = MathUtils.lerp(field.rotation.x, targetX, 0.18);
        field.rotation.y = MathUtils.lerp(field.rotation.y, targetY, 0.18);
        scene.updateMatrixWorld();

        if (highlighted) highlighted.material.opacity = 0.48;
        highlighted = undefined;
        marker.visible = false;
        if (interactive) {
            raycaster.setFromCamera(pointer, camera);
            const [hit] = raycaster.intersectObjects<Line<BufferGeometry, LineBasicMaterial>>(lines, false);
            if (hit) {
                hit.object.material.opacity = 0.95;
                highlighted = hit.object;
                marker.position.copy(hit.point);
                marker.visible = true;
            }
        }

        renderer.render(scene, camera);
        if (Math.abs(field.rotation.x - targetX) + Math.abs(field.rotation.y - targetY) > 0.001) {
            scheduleRender();
        }
    }

    function resize() {
        const {clientWidth: width, clientHeight: height} = section;
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        field.scale.x = camera.aspect;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(width, height, false);
        scheduleRender();
    }

    function movePointer(event: PointerEvent) {
        if (event.pointerType === 'touch' || reducedMotion.matches) return;
        const {left, top, width, height} = canvas.getBoundingClientRect();
        if (!width || !height) return;
        pointer.set((event.clientX - left) / width * 2 - 1, 1 - (event.clientY - top) / height * 2);
        pointerInside = true;
        scheduleRender();
    }

    function resetPointer() {
        pointerInside = false;
        if (reducedMotion.matches) field.rotation.set(0, 0, 0);
        scheduleRender();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(section);
    section.addEventListener('pointermove', movePointer);
    section.addEventListener('pointerleave', resetPointer);
    reducedMotion.addEventListener('change', resetPointer);
    resize();

    return () => {
        if (frame !== undefined) cancelAnimationFrame(frame);
        observer.disconnect();
        section.removeEventListener('pointermove', movePointer);
        section.removeEventListener('pointerleave', resetPointer);
        reducedMotion.removeEventListener('change', resetPointer);
        for (const line of lines) {
            line.geometry.dispose();
            line.material.dispose();
        }
        marker.geometry.dispose();
        marker.material.dispose();
        renderer.dispose();
    };
}
