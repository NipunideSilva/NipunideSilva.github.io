# Agent Guidelines for al-folio

A simple, clean, and responsive Jekyll theme for academics.

## Project-Specific Portfolio Rules

This repository is Nipuni de Silva's professional portfolio, `NipunideSilva.github.io`, serving academic, research, and industry recruiters.
Apply the existing al-folio guidance within the following project-specific constraints; these constraints take precedence over generic theme customization recommendations.

**Professional positioning:** Applied Mathematician | Scientific Machine Learning Researcher | Data-Driven Modeling & Dynamical Systems

- Retain the existing Jekyll framework and al-folio theme.
- Prioritize content development before visual redesign.
- Do not change CSS, typography, colors, layouts, themes, or dependencies unless explicitly requested. Generic setup and formatting instructions do not authorize dependency changes.
- Do not invent qualifications, certifications, research results, or achievements.
- Clearly distinguish completed, ongoing, and planned work; do not present planned work as an accomplishment.
- Preserve existing authentic content.
- Preserve the approved People page (`_pages/profiles.md`, `/people/`, and its navigation entry), all individual profiles, collaborator/workshop and leadership/student-association entries, photographs, descriptions, and alternating layout. Do not consolidate, delete, relocate, replace, or otherwise change this page without separate user approval.
- Remove or replace irrelevant al-folio demonstration content only when instructed.
- Make changes incrementally and stay within the scope of the current stage.
- Do not overwrite unrelated local changes, including through repository-wide formatting.
- Do not commit or push without the user's approval. The existing pre-commit checklist applies when a commit is approved.

The approved website structure is:

1. Home / About
2. Research & Publications
3. Projects
4. Teaching
5. Professional Development
6. CV & Résumé
7. Contact
8. People

Maintain approved content decisions, implementation stages, and progress in [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md).
Keep that internal planning document excluded from the generated public website through `_config.yml`.
The initial documentation stage permits only project documentation and the planning document's build exclusion; website content and appearance changes belong to later requested stages.

## Quick Links by Role

- **Are you a coding agent?** → Read [`.github/copilot-instructions.md`](.github/copilot-instructions.md) first (tech stack, build, CI/CD, common pitfalls & solutions)
- **Customizing the site?** → See [`.github/agents/customize.agent.md`](.github/agents/customize.agent.md)
- **Writing documentation?** → See [`.github/agents/docs.agent.md`](.github/agents/docs.agent.md)
- **Need setup/deployment help?** → [INSTALL.md](INSTALL.md)
- **Troubleshooting & FAQ?** → [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- **Customization & theming?** → [CUSTOMIZE.md](CUSTOMIZE.md)
- **Quick 5-min start?** → [QUICKSTART.md](QUICKSTART.md)

## Essential Commands

### Local Development (Docker)

The recommended approach is using Docker.

```bash
# Initial setup & start dev server
docker compose pull && docker compose up
# Site runs at http://localhost:8080

# Rebuild after changing dependencies or Dockerfile
docker compose up --build

# Stop containers and free port 8080
docker compose down
```

### Pre-Commit Checklist

Before every commit, you **must** run these steps:

1.  **Format Code:**
    ```bash
    # (First time only)
    npm install --save-dev prettier @shopify/prettier-plugin-liquid
    # Format all files
    npx prettier . --write
    ```
2.  **Build Locally & Verify:**

    ```bash
    # Rebuild the site
    docker compose up --build

    # Verify by visiting http://localhost:8080.
    # Check navigation, pages, images, and dark mode.
    ```

## Critical Configuration

When modifying `_config.yml`, these **must be updated together**:

- **Personal site:** `url: https://username.github.io` + `baseurl:` (empty)
- **Project site:** `url: https://username.github.io` + `baseurl: /repo-name/`
- **YAML errors:** Quote strings with special characters: `title: "My: Cool Site"`

## Development Workflow

- **Git & Commits:** For commit message format and Git practices, see [.github/GIT_WORKFLOW.md](.github/GIT_WORKFLOW.md).
- **Code-Specific Instructions:** Consult the relevant instruction file for your code type.

| File Type                                     | Instruction File                                                                                |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Markdown content (`_posts/`, `_pages/`, etc.) | [markdown-content.instructions.md](.github/instructions/markdown-content.instructions.md)       |
| YAML config (`_config.yml`, `_data/`)         | [yaml-configuration.instructions.md](.github/instructions/yaml-configuration.instructions.md)   |
| BibTeX (`_bibliography/`)                     | [bibtex-bibliography.instructions.md](.github/instructions/bibtex-bibliography.instructions.md) |
| Liquid templates (`_includes/`, `_layouts/`)  | [liquid-templates.instructions.md](.github/instructions/liquid-templates.instructions.md)       |
| JavaScript (`_scripts/`)                      | [javascript-scripts.instructions.md](.github/instructions/javascript-scripts.instructions.md)   |

## Common Issues

For troubleshooting, see:

- [Common Pitfalls & Workarounds](.github/copilot-instructions.md#common-pitfalls--workarounds) in copilot-instructions.md
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for detailed solutions
- [GitHub Issues](https://github.com/alshedivat/al-folio/issues) to search for your specific problem.
