
"use client";

import Link from "next/link";
import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { Menu, X } from "lucide-react";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import { navigation } from "@/features/landing/data/landing.data";
import { cn } from "@/lib/utils";

const DESKTOP_BREAKPOINT = "(min-width: 1024px)";

const focusStyles = cn(
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-black",
    "focus-visible:ring-offset-4"
);

const desktopLinkStyles = cn(
    "inline-flex min-h-11 shrink-0 items-center",
    "justify-center whitespace-nowrap rounded-pill",
    "px-2 xl:px-3",
    "text-body text-caption font-outfit font-normal leading-none",
    "",
    "transition-colors duration-200",
    "hover:text-[#14b70c]",
    "motion-reduce:transition-none",
    focusStyles
);

const mobileLinkStyles = cn(
    "flex min-h-11 w-full items-center",
    "rounded-logo px-4 py-3",
    "text-body font-normal",
    "text-text-secondary",
    "transition-colors duration-200",
    "hover:bg-off-white hover:text-black",
    "motion-reduce:transition-none",
    focusStyles
);

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [activeHash, setActiveHash] = useState("");

    const headerRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const closeMenu = useCallback(
        (restoreFocus = false) => {
            setOpen(false);

            if (restoreFocus) {
                menuButtonRef.current?.focus();
            }
        },
        []
    );

    // Synchronize navigation with the current URL hash.
    useEffect(() => {
        const syncHash = () => {
            setActiveHash(window.location.hash);
        };

        syncHash();

        window.addEventListener("hashchange", syncHash);

        return () => {
            window.removeEventListener("hashchange", syncHash);
        };
    }, []);

    // Mobile menu interaction and responsive cleanup.
    useEffect(() => {
        if (!open) return;

        const desktopQuery = window.matchMedia(
            DESKTOP_BREAKPOINT
        );

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeMenu(true);
            }
        };

        const handleOutsideClick = (event: PointerEvent) => {
            if (
                event.target instanceof Node &&
                !headerRef.current?.contains(event.target)
            ) {
                closeMenu();
            }
        };

        const handleFocusOutside = (event: FocusEvent) => {
            if (
                event.target instanceof Node &&
                !headerRef.current?.contains(event.target)
            ) {
                closeMenu();
            }
        };

        const handleBreakpointChange = (
            event: MediaQueryListEvent
        ) => {
            if (event.matches) {
                closeMenu();
            }
        };

        const handleHashChange = () => {
            closeMenu();
        };

        document.addEventListener("keydown", handleKeyDown);

        document.addEventListener(
            "pointerdown",
            handleOutsideClick
        );

        document.addEventListener(
            "focusin",
            handleFocusOutside
        );

        desktopQuery.addEventListener(
            "change",
            handleBreakpointChange
        );

        window.addEventListener(
            "hashchange",
            handleHashChange
        );

        return () => {
            document.removeEventListener(
                "keydown",
                handleKeyDown
            );

            document.removeEventListener(
                "pointerdown",
                handleOutsideClick
            );

            document.removeEventListener(
                "focusin",
                handleFocusOutside
            );

            desktopQuery.removeEventListener(
                "change",
                handleBreakpointChange
            );

            window.removeEventListener(
                "hashchange",
                handleHashChange
            );
        };
    }, [open, closeMenu]);

    const handleNavigation = useCallback(
        (href: string) => {
            if (href.startsWith("#")) {
                setActiveHash(href);
            }

            closeMenu();
        },
        [closeMenu]
    );

    return (
        <header
            ref={headerRef}
            className="
        absolute
        inset-x-0
        top-0
        z-50
        w-full
        min-w-0
        bg-transparent
      "
        >
            <Container
                variant="hero"
                className="
          relative
          grid
          min-h-[var(--navbar-height)]
          min-w-0
          grid-cols-[1fr_auto]
          items-center
          gap-x-4
          py-3
          sm:py-4
          lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
          lg:gap-x-6
        "
            >
                {/* Brand logo */}
                <Link
                    href="/"
                    aria-label="Quick Cargo home"
                    onClick={() => closeMenu()}
                    className={cn(
                        "relative z-10",
                        "inline-flex size-11 shrink-0",
                        "items-center justify-center",
                        "justify-self-start",
                        "rounded-logo bg-black text-white",
                        "lg:size-navbar-logo",
                        focusStyles
                    )}
                />

                {/* Desktop navigation */}
                <nav
                    aria-label="Main navigation"
                    className="
            relative
            z-10
            hidden
            min-w-0
            items-center
            justify-center
            justify-self-center
            gap-1
            rounded-pill
            bg-white
            px-3
            
        shadow-[0px_0px_18px_0px_#00000014]
            lg:flex
            xl:gap-2
            xl:px-5
          "
                >
                    {navigation.map((item) => {
                        const isActive = activeHash === item.href;

                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                aria-current={
                                    isActive ? "location" : undefined
                                }
                                onClick={() =>
                                    handleNavigation(item.href)
                                }
                                className={cn(
                                    desktopLinkStyles,
                                    isActive && " text-caption font-outfit"
                                )}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>

                {/* Desktop download CTA */}
                <div
                    className="
            relative
            z-10
            hidden
            min-w-0
            items-center
            justify-self-end
            lg:flex
          "
                >
                    <Button
                        href="#download"
                        variant="primary"
                        size="hero"
                        onClick={() =>
                            handleNavigation("#download")
                        }
                        className={cn(
                            "shrink-0 whitespace-nowrap",
                            "rounded-pill",
                            focusStyles
                        )}
                    >
                        Get the app
                    </Button>
                </div>

                {/* Mobile menu toggle */}
                <button
                    ref={menuButtonRef}
                    type="button"
                    aria-label={
                        open ? "Close menu" : "Open menu"
                    }
                    aria-expanded={open}
                    aria-controls="mobile-navigation"
                    onClick={() => {
                        if (open) {
                            closeMenu(true);
                        } else {
                            setOpen(true);
                        }
                    }}
                    className={cn(
                        "relative z-20",
                        "inline-flex size-11 shrink-0",
                        "items-center justify-center",
                        "justify-self-end",
                        "rounded-pill border border-stroke",
                        "bg-white text-black",
                        "transition-colors duration-200",
                        "hover:bg-off-white",
                        "motion-reduce:transition-none",
                        "lg:hidden",
                        focusStyles
                    )}
                >
                    {open ? (
                        <X
                            size={22}
                            strokeWidth={1.7}
                            aria-hidden="true"
                        />
                    ) : (
                        <Menu
                            size={22}
                            strokeWidth={1.7}
                            aria-hidden="true"
                        />
                    )}
                </button>

                {/* Mobile navigation dropdown */}
                <nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    hidden={!open}
                    className="
            absolute
            inset-x-[var(--hero-layout-gutter)]
            top-full
            z-30
            mt-2
            max-h-[calc(100dvh-var(--navbar-height)-24px)]
            overflow-y-auto
            overscroll-contain
            rounded-card
            border
            border-stroke
            bg-white
            p-3
            shadow-dropdown
            sm:p-4
            lg:hidden
          "
                >
                    <div className="flex min-w-0 flex-col gap-1">
                        {navigation.map((item) => {
                            const isActive = activeHash === item.href;

                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    aria-current={
                                        isActive ? "location" : undefined
                                    }
                                    onClick={() =>
                                        handleNavigation(item.href)
                                    }
                                    className={cn(
                                        mobileLinkStyles,
                                        isActive && "bg-off-white text-black"
                                    )}
                                >
                                    {item.label}
                                </a>
                            );
                        })}

                        <div className="mt-2 border-t border-stroke pt-3">
                            <Button
                                href="#download"
                                variant="primary"
                                size="hero"
                                onClick={() =>
                                    handleNavigation("#download")
                                }
                                className={cn(
                                    "w-full justify-center rounded-pill",
                                    focusStyles
                                )}
                            >
                                Get the app
                            </Button>
                        </div>
                    </div>
                </nav>
            </Container>
        </header>
    );
}
