"use client";

// components/shared/MDXContent.tsx
// Renders Velite-compiled MDX body content.
//
// The `body` field produced by Velite's s.mdx() is a pre-compiled code string.
// This component is a stub — the render strategy must be chosen and implemented
// before this component is used in production.
//
// See https://velite.js.org/guide/velite-fields#s-mdx for the recommended
// approach for your installed Velite version.
//
// Implementation should be done as part of T7 (Blog pages) when the full
// MDX rendering pipeline is wired up.

interface MDXContentProps {
  /** Velite's compiled MDX code string (the `body` field from a collection entry). */
  code: string;
  /** Optional component overrides forwarded to the MDX renderer. */
  components?: Record<string, React.ComponentType>;
}

export function MDXContent({ code: _code, components: _components }: MDXContentProps): never {
  throw new Error(
    "MDXContent is a stub. Implement the render strategy before use. " +
      "See: https://velite.js.org/guide/velite-fields#s-mdx",
  );
}
