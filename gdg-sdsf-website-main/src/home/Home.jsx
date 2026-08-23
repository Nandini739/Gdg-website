import { useRef } from 'react';
import { Link } from 'react-router-dom';
import hero from '../assets/hero.png';
import red from '../assets/red.png';
import blue from '../assets/blue.png';

import events from '../events/events.json';
import team from '../team/team.json';
import flashbacks from '../flashback/flashback.json';

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, TextPlugin);

// Stats are derived from the site's own data so they can never go stale.
const stats = [
    { value: events.length, suffix: '+', label: 'Events Hosted', color: 'var(--g-blue)' },
    { value: Object.keys(team).length, suffix: '', label: 'Years Running', color: 'var(--g-red)' },
    { value: Object.values(team).flat().length, suffix: '', label: 'Core Team Members', color: 'var(--g-yellow)' },
    { value: flashbacks.reduce((n, f) => n + f.images.length, 0), suffix: '+', label: 'Moments Captured', color: 'var(--g-green)' },
];

const focusAreas = [
    { icon: 'bi-code-slash', label: 'Web Development', color: 'var(--g-blue)' },
    { icon: 'bi-cpu', label: 'AI & Machine Learning', color: 'var(--g-red)' },
    { icon: 'bi-cloud', label: 'Google Cloud', color: 'var(--g-yellow)' },
    { icon: 'bi-android2', label: 'Android', color: 'var(--g-green)' },
    { icon: 'bi-git', label: 'Open Source', color: 'var(--g-blue)' },
    { icon: 'bi-palette', label: 'UI / UX Design', color: 'var(--g-red)' },
];

const Home = () => {
    const heroRef = useRef(null);
    const statsRef = useRef(null);
    const section1Ref = useRef(null);
    const section2Ref = useRef(null);
    const ctaRef = useRef(null);

    useGSAP(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Headings carry their real text in the markup for SEO and no-JS readers;
        // we clear them here (before paint) and type them back in.
        const typeIn = (selector, trigger) => {
            const el = document.querySelector(selector);
            if (!el) return;
            const full = el.dataset.text || el.textContent.trim();
            el.dataset.text = full;

            if (reduced) return;

            gsap.set(el, { text: "" });

            gsap.to(el, {
                duration: Math.min(2, full.length * 0.055),
                text: full,
                ease: "none",
                // Caret appears only while typing, never on an empty off-screen heading.
                onStart: () => el.classList.add('is-typing'),
                onComplete: () => el.classList.remove('is-typing'),
                ...(trigger
                    ? { scrollTrigger: { trigger, start: "top 78%", once: true } }
                    : {}),
            });
        };

        /* ---------------------------------------------------------------- Hero */
        const heroTl = gsap.timeline();

        heroTl.from(".hero-badge", { y: -18, opacity: 0, duration: 0.6, ease: "power2.out" });

        typeIn(".hero-title");

        heroTl.from(".hero-text", { y: 30, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.2")
            .from(".hero-actions > *", {
                y: 22,
                opacity: 0,
                duration: 0.6,
                stagger: 0.12,
                ease: "back.out(1.6)",
            }, "-=0.4")
            .from(".scroll-cue", { opacity: 0, duration: 0.6 }, "-=0.2");

        heroTl.from(".hero-image", {
            x: 120,
            rotationY: 35,
            scale: 0.85,
            opacity: 0,
            duration: 1.4,
            ease: "power3.out",
        }, 0);

        // Sweep the gradient across the wordmark, forever.
        gsap.to(".hero-title", {
            backgroundPosition: "200% 50%",
            duration: 8,
            ease: "none",
            repeat: -1,
            yoyo: true,
        });

        gsap.to(".hero-image", {
            y: "+=18",
            duration: 3.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            force3D: true,
        });

        /* -------------------------------------------------- Scroll progress bar */
        gsap.to(".scroll-progress", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: 0.25 },
        });

        /* ------------------------------------------------------ Parallax orbs */
        gsap.utils.toArray(".floating-element").forEach((orb, i) => {
            gsap.to(orb, {
                y: (i % 2 === 0 ? -1 : 1) * gsap.utils.random(60, 120),
                ease: "none",
                scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1 },
            });
            gsap.to(orb, {
                x: `random(-14, 14)`,
                rotation: `random(-12, 12)`,
                duration: gsap.utils.random(4, 7),
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
                force3D: true,
            });
        });

        /* -------------------------------------------------------- Stats count-up */
        gsap.utils.toArray(".stat-value").forEach((el) => {
            const target = Number(el.dataset.value);
            const suffix = el.dataset.suffix || '';
            const counter = { n: 0 };

            if (reduced) return;

            // Markup ships the real number (SEO / no-JS); zero it before paint
            // so the count-up doesn't visibly snap backwards on scroll-in.
            el.textContent = '0' + suffix;

            gsap.to(counter, {
                n: target,
                duration: 1.6,
                ease: "power2.out",
                scrollTrigger: { trigger: statsRef.current, start: "top 85%", once: true },
                onUpdate: () => { el.textContent = Math.round(counter.n) + suffix; },
            });
        });

        gsap.from(".stat-card", {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: statsRef.current, start: "top 85%", once: true },
        });

        /* ----------------------------------------------------------- Section 1 */
        typeIn(".section1-heading", section1Ref.current);

        gsap.from(".section1-image", {
            scrollTrigger: { trigger: section1Ref.current, start: "top 78%", once: true },
            x: -70, opacity: 0, duration: 1.1, ease: "power3.out",
        });

        gsap.from(".section1-content .reveal", {
            scrollTrigger: { trigger: section1Ref.current, start: "top 78%", once: true },
            y: 34, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
        });

        gsap.from(".focus-chip", {
            scrollTrigger: { trigger: ".focus-strip", start: "top 88%", once: true },
            y: 18, opacity: 0, scale: 0.92, duration: 0.5, stagger: 0.07, ease: "back.out(1.7)",
        });

        /* ----------------------------------------------------------- Section 2 */
        typeIn(".section2-heading", section2Ref.current);

        gsap.from(".section2-image", {
            scrollTrigger: { trigger: section2Ref.current, start: "top 78%", once: true },
            x: 70, opacity: 0, duration: 1.1, ease: "power3.out",
        });

        gsap.from(".section2-content .reveal", {
            scrollTrigger: { trigger: section2Ref.current, start: "top 78%", once: true },
            y: 34, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
        });

        /* ---------------------------------------------------------------- CTA */
        gsap.from(".cta-panel", {
            scrollTrigger: { trigger: ctaRef.current, start: "top 85%", once: true },
            y: 40, opacity: 0, scale: 0.97, duration: 0.9, ease: "power3.out",
        });

        if (window.innerWidth < 768) {
            gsap.set(".floating-element", { scale: 0.6 });
        }
    }, []);

    // Shared 3D tilt for the illustrations
    const tilt = (deg) => ({
        onMouseEnter: (e) => gsap.to(e.currentTarget, { rotationY: deg, scale: 1.04, duration: 0.5, ease: "power2.out" }),
        onMouseLeave: (e) => gsap.to(e.currentTarget, { rotationY: -deg, scale: 1, duration: 0.5, ease: "power2.out" }),
    });

    return (
        <>
            <div className="scroll-progress" />

            {/* ============================================================ Hero */}
            <section className="position-relative overflow-hidden" ref={heroRef}>
                <div className="hero-aurora" />
                <div className="hero-grid" />

                {/* Decorative orbs */}
                <div className="floating-element" style={{ position: 'absolute', top: '12%', left: '8%', width: '72px', height: '72px', background: 'linear-gradient(45deg, var(--g-blue), var(--g-green))', opacity: 0.18, borderRadius: '50%', zIndex: 0 }} />
                <div className="floating-element" style={{ position: 'absolute', top: '22%', right: '12%', width: '44px', height: '44px', background: 'linear-gradient(45deg, var(--g-red), var(--g-yellow))', opacity: 0.2, borderRadius: '50%', zIndex: 0 }} />
                <div className="floating-element" style={{ position: 'absolute', bottom: '18%', left: '16%', width: '96px', height: '96px', background: 'linear-gradient(45deg, var(--g-yellow), var(--g-red))', opacity: 0.14, borderRadius: '50%', zIndex: 0 }} />
                <div className="floating-element" style={{ position: 'absolute', bottom: '26%', right: '8%', width: '56px', height: '56px', background: 'linear-gradient(45deg, var(--g-green), var(--g-blue))', opacity: 0.18, borderRadius: '50%', zIndex: 0 }} />

                <div className="container col-xxl-8 position-relative" style={{ zIndex: 1 }}>
                    <div className="row flex-lg-row-reverse align-items-center g-5 py-5" style={{ minHeight: '92vh' }}>
                        <div className="col-10 col-sm-8 col-lg-6">
                            <img
                                src={hero}
                                className="d-block mx-lg-auto img-fluid hero-image"
                                alt="Illustration of students building with Google technologies"
                                width="488"
                                height="488"
                                style={{ transform: 'perspective(1000px) rotateY(-5deg)' }}
                                {...tilt(5)}
                            />
                        </div>

                        <div className="col-lg-6">
                            <div className="hero-badge mb-4">
                                <span className="dot-cluster">
                                    <span /><span /><span /><span />
                                </span>
                                Google Developer Groups On Campus · SDSF, DAVV
                            </div>

                            <h1 className="display-4 fw-bold mb-4 hero-title">Hello, Programmers!</h1>

                            <p className="lead hero-text" style={{ fontSize: '1.15rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                                Google Developer Groups are university based community groups for students interested in
                                Google developer technologies. Students from all undergraduate or graduate programs with an
                                interest in growing as a developer are welcome. By joining a GDG, students grow their
                                knowledge in a peer-to-peer learning environment and build solutions for local businesses
                                and their community.
                            </p>

                            <div className="d-flex flex-wrap gap-3 mt-4 hero-actions">
                                <a
                                    href="https://gdg.community.dev/gdg-on-campus-school-of-data-science-and-forecasting-indore-india/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-gdg btn-lg"
                                >
                                    Join the Chapter <i className="bi bi-arrow-right ms-1" />
                                </a>
                                <Link to="/events" className="btn btn-gdg-ghost btn-lg">
                                    <i className="bi bi-calendar-event me-2" /> Explore Events
                                </Link>
                            </div>

                            <div className="mt-5 d-none d-lg-block">
                                <a href="#what-we-do" className="scroll-cue">
                                    <span className="mouse" />
                                    Scroll
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================== Stats */}
            <section className="stats-band py-5" ref={statsRef}>
                <div className="container col-xxl-8">
                    <div className="row g-4">
                        {stats.map((s) => (
                            <div className="col-6 col-lg-3" key={s.label}>
                                <div className="stat-card">
                                    <div
                                        className="stat-value"
                                        style={{ color: s.color }}
                                        data-value={s.value}
                                        data-suffix={s.suffix}
                                    >
                                        {s.value}{s.suffix}
                                    </div>
                                    <div className="stat-label">{s.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ==================================================== What we do */}
            <section className="position-relative overflow-hidden" id="what-we-do" ref={section1Ref}>
                <div className="container col-xxl-8">
                    <div className="row flex-lg-row-reverse align-items-center g-5 py-5" style={{ minHeight: '80vh' }}>
                        <div className="col-lg-6 section1-content">
                            <div className="section-eyebrow reveal" style={{ color: 'var(--g-blue)' }}>Our Mission</div>
                            <h2 className="display-5 fw-bold section-heading section1-heading">What we do!</h2>
                            <span className="section-rule" style={{ background: 'var(--g-blue)' }} />
                            <p className="lead reveal" style={{ fontSize: '1.12rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                                Google Developer Groups on Campus at the School of Data Science and Forecasting, DAVV, is a
                                student-led technical club dedicated to fostering a vibrant community of tech enthusiasts.
                                Our club empowers students to explore the latest advancements in computer technology,
                                collaborate with like-minded peers and develop valuable skills through hands-on learning
                                and engaging events.
                            </p>

                            <div className="d-flex flex-wrap gap-2 mt-4 focus-strip">
                                {focusAreas.map((f) => (
                                    <span className="focus-chip" key={f.label}>
                                        <i className={`bi ${f.icon}`} style={{ color: f.color }} />
                                        {f.label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="col-10 col-sm-8 col-lg-6">
                            <img
                                src={blue}
                                className="d-block mx-lg-auto img-fluid section-visual section1-image"
                                alt="Students collaborating at a GDG on Campus session"
                                width="488"
                                height="488"
                                loading="lazy"
                                style={{ transform: 'perspective(1000px) rotateY(5deg)' }}
                                {...tilt(-5)}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container">
                <hr className="section-divider my-0" />
            </div>

            {/* ============================================== What we have done */}
            <section className="position-relative overflow-hidden" ref={section2Ref}>
                <div className="container col-xxl-8">
                    <div className="row flex-lg-row-reverse align-items-center g-5 py-5" style={{ minHeight: '80vh' }}>
                        <div className="col-10 col-sm-8 col-lg-6">
                            <img
                                src={red}
                                className="d-block mx-lg-auto img-fluid section-visual section2-image"
                                alt="Highlights from past GDG on Campus events"
                                width="488"
                                height="488"
                                loading="lazy"
                                style={{ transform: 'perspective(1000px) rotateY(-5deg)' }}
                                {...tilt(5)}
                            />
                        </div>

                        <div className="col-lg-6 section2-content">
                            <div className="section-eyebrow reveal" style={{ color: 'var(--g-red)' }}>Our Track Record</div>
                            <h2 className="display-5 fw-bold section-heading section2-heading">What we have done!</h2>
                            <span className="section-rule" style={{ background: 'var(--g-red)' }} />
                            <p className="lead reveal" style={{ fontSize: '1.12rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                                As Google Developer Groups, we&apos;ve hosted meetups, hands-on workshops and hackathons to
                                explore technologies like AI, cloud and mobile development. From networking events to
                                collaborative coding sessions, we&apos;ve connected developers, shared knowledge and built
                                impactful solutions, fostering innovation and growth within our community.
                            </p>

                            <div className="d-flex flex-wrap gap-3 mt-4 reveal">
                                <Link to="/flashback" className="btn btn-gdg-ghost">
                                    <i className="bi bi-images me-2" /> View Flashback
                                </Link>
                                <Link to="/team" className="btn btn-gdg-ghost">
                                    <i className="bi bi-people me-2" /> Meet the Team
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================================================ CTA */}
            <section className="container col-xxl-8 py-5 my-4" ref={ctaRef}>
                <div className="cta-panel">
                    <span className="stripe" />
                    <h2 className="fw-bold mb-3" style={{ color: 'var(--text-color)' }}>
                        Ready to build something with us?
                    </h2>
                    <p className="lead mb-4 mx-auto" style={{ maxWidth: '620px', color: 'var(--text-muted)' }}>
                        Whether you are writing your first line of code or shipping your tenth project, there is a place
                        for you at GDG On Campus SDSF. Come for the workshops, stay for the community.
                    </p>
                    <div className="d-flex flex-wrap gap-3 justify-content-center">
                        <a
                            href="https://gdg.community.dev/gdg-on-campus-school-of-data-science-and-forecasting-indore-india/"
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-gdg btn-lg"
                        >
                            Become a Member <i className="bi bi-arrow-right ms-1" />
                        </a>
                        <Link to="/contact-us" className="btn btn-gdg-ghost btn-lg">
                            <i className="bi bi-envelope me-2" /> Get in Touch
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
