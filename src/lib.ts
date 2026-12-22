// Shared class strings from the Figma design.
export const shell = "mx-auto w-[calc(100%-3rem)] max-w-[1180px] sm:w-[calc(100%-5rem)]";
export const mono = "font-mono text-xs font-normal uppercase tracking-[.12em]";
export const sectionTitle = "text-[32px] font-semibold leading-[1.05] tracking-[-.045em] md:text-[42px]";
export const isExternal = (href?: string | null) => !!href && /^https?:/.test(href);
