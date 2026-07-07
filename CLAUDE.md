# Project Development Rules

*   **Rule 1: Accessibility First (a11y):** Every dynamic form control or error state generated must include appropriate ARIA attributes (`aria-invalid`, `aria-live`, `aria-describedby`) and maintain keyboard navigation support.
*   **Rule 2: Automated Verification Loops:** Never declare a feature complete based on code generation alone. Every UI interactive element must be generated alongside an explicit test script or client-side verification function to validate edge cases.
*   **Rule 3: Explicit State Management:** UI loading states, success states, and validation failures must be explicitly handled via distinct CSS classes (e.g., `.is-invalid`, `.is-loading`) rather than inline style injections.