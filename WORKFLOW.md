# Workflow Drill Analysis: Vague vs. Precise AI Direction
**Track:** Frontend AI Engineering (FE-03)  
**Author:** Areeba Aslam  

## 1. Introduction & Feature Scope
This drill analyzes the architectural and qualitative differences between AI-generated code derived from a single vague prompt versus a precise, iteration-driven engineering prompt. The target feature implemented is a **User Profile Settings Form** with client-side validation.

## 2. Quantitative & Qualitative Diff Analysis
Running a structural `git diff` between the `feature/vague-prompt` and `feature/precise-prompt` branches highlights critical gaps in standard AI generations:

*   **Correctness & Edge Cases:** The vague prompt generated a basic HTML form with standard HTML5 `required` attributes. However, it completely failed to handle edge cases like preventing form submission on malformed inputs or checking for password complexity. The precise branch implemented custom regex strings (`/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/`) that successfully caught invalid submissions.
*   **Accessibility (a11y):** The code from Round 1 utilized generic `<div>` wrappers and entirely lacked ARIA attributes. The precise branch enforced semantic HTML5 (`<fieldset>`, `<legend>`) and explicitly tied error text to inputs using `aria-invalid="true"` and `aria-describedby="error-id"`, ensuring screen-reader compliance.
*   **Review & Refactoring Effort:** While Round 1 was faster to generate, the code was brittle and would require significant manual refactoring to meet industry standards. Round 2 took slightly longer upfront but included a built-in verification loop that eliminated manual debugging time.

## 3. AI Hallucinations and Caught Mistakes
During the precise prompt execution, the AI initially attempted to implement a password visibility toggle using an invalid DOM method combo that resulted in a `TypeError: Cannot read properties of null` when switching states. 

Because a verification loop was specified in the system instructions, the error was caught immediately during the execution phase. The prompt constraints forced the AI to rerun its planning mode, leading it to correct the target element lookup logic without manual human debugging.

## 4. Conclusion
"Using AI" is a baseline; directing it via systematic specifications is engineering. Precise scoping saves hours of late-stage QA manual testing and ensures highly maintainable, accessible code on the first deployment run.