import { useEffect, useRef } from 'react';
import { useCursor } from '../context/CursorContext.jsx';

export default function Cursor() {
    const { variant, text } = useCursor();
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const textRef = useRef(null);
    const mouse = useRef({ x: 0, y: 0 });
    const ring = useRef({ x: 0, y: 0 });

    useEffect(() => {
        if (window.matchMedia('(hover: none)').matches) return;

        const onMove = (e) => {
            mouse.current.x = e.clientX;
            mouse.current.y = e.clientY;
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
            }
            if (textRef.current) {
                textRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
            }
        };

        let raf = 0;
        const animate = () => {
            ring.current.x += (mouse.current.x - ring.current.x) * 0.18;
            ring.current.y += (mouse.current.y - ring.current.y) * 0.18;
            if (ringRef.current) {
                ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`;
            }
            raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);

        const onDown = () => ringRef.current?.classList.add('click');
        const onUp = () => ringRef.current?.classList.remove('click');

        window.addEventListener('mousemove', onMove);
        window.addEventListener('mousedown', onDown);
        window.addEventListener('mouseup', onUp);

        return () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mousedown', onDown);
            window.removeEventListener('mouseup', onUp);
            cancelAnimationFrame(raf);
        };
    }, []);

    useEffect(() => {
        if (window.matchMedia('(hover: none)').matches) return;
        const links = document.querySelectorAll('a, button, .work-card, .job-row, .service-tag, [data-cursor-hover]');
        const enter = () => ringRef.current?.classList.add('hover');
        const leave = () => ringRef.current?.classList.remove('hover');
        links.forEach((l) => {
            l.addEventListener('mouseenter', enter);
            l.addEventListener('mouseleave', leave);
        });
        return () => {
            links.forEach((l) => {
                l.removeEventListener('mouseenter', enter);
                l.removeEventListener('mouseleave', leave);
            });
        };
    });

    return (
        <>
            <div ref={dotRef} className="cursor-dot" />
            <div ref={ringRef} className={`cursor-ring ${variant !== 'default' ? variant : ''}`} />
            {text && <div ref={textRef} className={`cursor-text ${text ? 'show' : ''}`}>{text}</div>}
        </>
    );
}
