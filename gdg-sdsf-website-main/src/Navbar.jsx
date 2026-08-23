import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom';
import logo from './assets/logo.png'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const NAV_ITEMS = [
    { path: '/', label: 'Home', color: 'var(--g-blue)' },
    { path: '/events', label: 'Events', color: 'var(--g-red)' },
    { path: '/flashback', label: 'Flashback', color: 'var(--g-yellow)' },
    { path: '/team', label: 'Team', color: 'var(--g-green)' },
    { path: '/contact-us', label: 'Contact Us', color: 'var(--g-blue)' },
];

const COMMUNITY_URL =
    'https://gdg.community.dev/gdg-on-campus-school-of-data-science-and-forecasting-indore-india/';

// --- ThemeToggle Component ---
const ThemeToggle = ({ isDark, setIsDark }) => (
    <button
        type="button"
        onClick={() => setIsDark(!isDark)}
        className="theme-toggle-btn"
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light mode' : 'Dark mode'}
    >
        <i
            className={isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill'}
            style={{ color: isDark ? 'var(--g-yellow)' : 'var(--g-blue)' }}
        />
    </button>
);

// --- Main Navbar Component ---
const Navbar = ({ isDark, setIsDark }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location]);

    useGSAP(() => {
        gsap.from(".navbar-brand img", { y: -40, opacity: 0, duration: 0.9, ease: "power3.out" });
        gsap.from(".nav-item", { y: -18, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power2.out" });
    }, []);

    return (
        <nav className={`navbar navbar-expand-md gdg-navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container d-flex justify-content-between align-items-center">

                {/* Brand / Logo */}
                <Link className="navbar-brand p-0 m-0" to="/">
                    {/* Stacked mark — sized by height in CSS (it is 2:1, not 6:1
                        like the old banner) so the navbar stays compact and the
                        size stays responsive to window resizes. */}
                    <img
                        src={logo}
                        alt="GDG On Campus · School of Data Science and Forecasting"
                        className="nav-logo"
                        style={{ filter: 'var(--logo-filter)' }}
                    />
                </Link>

                <div className="d-flex align-items-center d-md-none">
                    <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
                    <button
                        className={`navbar-toggler nav-burger ms-2 ${mobileMenuOpen ? 'open' : 'collapsed'}`}
                        type="button"
                        aria-expanded={mobileMenuOpen}
                        aria-label="Toggle navigation"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <span /><span /><span />
                    </button>
                </div>

                <div
                    className={`collapse navbar-collapse justify-content-end ${mobileMenuOpen ? 'show' : ''}`}
                    id="navbarNav"
                >
                    <ul className="navbar-nav align-items-md-center gap-md-1">
                        {NAV_ITEMS.map(({ path, label, color }) => (
                            <li className="nav-item" key={path}>
                                <Link
                                    className={`nav-link gdg-nav-link ${location.pathname === path ? 'active' : ''}`}
                                    to={path}
                                    style={{ '--link-color': color }}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}

                        <li className="nav-item ms-md-3 mt-3 mt-md-0">
                            <a
                                className="nav-cta"
                                href={COMMUNITY_URL}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Join Us <i className="bi bi-arrow-up-right ms-1" />
                            </a>
                        </li>

                        <li className="nav-item d-none d-md-block ms-md-2">
                            <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
