import { Link } from '@inertiajs/react';

const LOGO_SRC = '/brand-logos/exa-logo.webp';

/**
 * EXA Engineering logo: the company's own artwork (leaf, solar panel and sun
 * above the "EXA Engineering" lettering).
 *
 * The artwork has dark lettering, so on dark surfaces (`tone="light"`) it sits
 * on a white tile; on light surfaces it is shown as is. `size` is the height
 * in pixels; pass sizing classes through `className` to make it responsive.
 */
export function ExaMark({ size = 40, tone = 'default', className = '' }) {
    const image = (
        <img
            src={LOGO_SRC}
            alt="EXA Engineering"
            width="700"
            height="803"
            className="h-full w-full object-contain"
            decoding="async"
        />
    );

    if (tone === 'light') {
        return (
            <span
                className={`inline-flex shrink-0 items-center justify-center rounded-[22%] bg-white p-[7%] shadow-md ${className}`}
                style={{ width: size, height: size }}
            >
                {image}
            </span>
        );
    }

    return (
        <span className={`inline-flex shrink-0 items-center justify-center ${className}`} style={{ width: size, height: size }}>
            {image}
        </span>
    );
}

/** Wordmark: "EXA ENGINEERING" in the site's display face, for use beside the logo. */
export function ExaWordmark({ tone = 'default', className = '', sub = 'ENGINEERING' }) {
    const primary = tone === 'light' ? 'text-white' : 'text-[#15181B]';
    const secondary = tone === 'light' ? 'text-white/60' : 'text-[#565C60]';

    return (
        <span className={`font-display font-semibold tracking-tight leading-none ${primary} ${className}`}>
            EXA <span className={`font-medium ${secondary}`}>{sub}</span>
        </span>
    );
}

/** Full lockup (logo + wordmark), optionally wrapped in a link. */
export default function ExaLogo({ href = '/', tone = 'default', size = 40, textClass = 'text-xl', className = '' }) {
    const inner = (
        <>
            <ExaMark size={size} tone={tone} />
            <ExaWordmark tone={tone} className={textClass} />
        </>
    );

    if (!href) {
        return <span className={`flex items-center gap-3 ${className}`}>{inner}</span>;
    }

    return (
        <Link href={href} className={`flex shrink-0 items-center gap-3 ${className}`} aria-label="EXA Engineering — home">
            {inner}
        </Link>
    );
}
