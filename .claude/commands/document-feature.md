---
description: Automatically generate technical documentation for developers AND user guides for end users when adding a new feature
---

# Document Feature Command

Accepts a feature name as input, analyzes the code, and automatically generates:
1. **`docs/dev/[feature-name].md`** - Technical documentation for developers
2. **`docs/user/[feature-name].md`** - User-friendly guide for end users

Both documents include cross-references to each other and follow the project's existing documentation patterns.

## Usage

```
/document-feature <feature-name>
```

**Examples:**
```
/document-feature data-export
/document-feature user-authentication
/document-feature dark-mode
```

Claude will:
1. Accept the feature name as input
2. Analyze relevant code files for that feature
3. Generate both technical and user documentation
4. Add cross-references between the two docs
5. Include screenshot placeholders in user docs
6. Follow existing documentation patterns
7. Save to appropriate directories

## What Gets Generated

### 1. Technical Documentation (`docs/dev/[feature-name].md`)

**For:** Developers, architects, maintainers

**Includes:**
- Architecture overview with diagrams
- Code implementation details
- Component/API reference
- State management approach
- Error handling patterns
- Security considerations
- Performance analysis
- Testing strategy
- Integration guide
- Code examples

### 2. User Guide (`docs/user/[feature-name].md`)

**For:** End users, product managers, support teams

**Includes:**
- Feature overview (what it does, why use it)
- Getting started guide
- Step-by-step tutorials
- Screenshots and diagrams
- Use case examples
- Tips and best practices
- Troubleshooting guide
- FAQ section

## Process

1. **Accept Input** - Takes feature name as parameter
2. **Analyze Code** - Searches for relevant files (components, pages, utils, types)
3. **Extract Information** - Identifies patterns, components, user flows, APIs
4. **Check Patterns** - Reviews existing docs to match style and structure
5. **Generate Docs** - Creates both technical and user documentation
6. **Add Cross-References** - Links between dev and user docs
7. **Add Placeholders** - Includes screenshot placeholders in user guide
8. **Save Files** - Organizes into `docs/dev/` and `docs/user/` directories

## Example

After implementing a data export feature:

```
/document-feature data-export
```

Claude will:
1. Search for files related to "data-export" or "export"
2. Analyze components, utils, and integration code
3. Generate comprehensive documentation

**Generates:**
- `docs/dev/data-export.md` - Technical implementation details
- `docs/user/data-export.md` - How-to guide for users

Both files will reference each other:
- User doc links to dev doc for advanced customization
- Dev doc links to user doc for usage examples

## Documentation Structure

### Technical Doc Template
```markdown
# [Feature Name] - Technical Documentation

> **User Guide:** For usage instructions, see [User Guide](../user/[feature-name].md)

## Overview
- What it does
- Architecture diagram
- Key components

## Code Structure
- Files and locations
- Component hierarchy
- Dependencies

## Implementation Details
- State management
- API/interfaces
- Error handling

## Performance & Security
- Performance metrics
- Security considerations
- Best practices

## Developer Guide
- Setup/integration
- Testing strategy
- Extending the feature

## See Also
- [User Guide](../user/[feature-name].md) - End user documentation
```

### User Guide Template
```markdown
# [Feature Name] - User Guide

> **For Developers:** Technical details at [Technical Documentation](../dev/[feature-name].md)

## What is [Feature Name]?
- Plain English explanation
- Why you'd use it
- Key benefits

## Getting Started

![Feature overview](../assets/screenshots/[feature-name]-overview.png)
<!-- TODO: Add screenshot -->

Quick start in 3 steps:
1. Step one
2. Step two
3. Step three

## How to Use

### Tutorial: Basic Usage

![Step 1](../assets/screenshots/[feature-name]-step1.png)
<!-- TODO: Add screenshot -->

1. Detailed step
2. Next step
3. Final step

### Tutorial: Advanced Features

![Advanced view](../assets/screenshots/[feature-name]-advanced.png)
<!-- TODO: Add screenshot -->

## Tips & Tricks
- Best practices
- Pro tips
- Common workflows

## Troubleshooting

**Problem:** Issue description
**Solution:** How to fix

**Problem:** Another issue
**Solution:** Fix steps

## FAQ

**Q: Common question?**
A: Answer

**Q: Another question?**
A: Answer

## Need Help?
- Technical details: [Developer Documentation](../dev/[feature-name].md)
- Report issues: [GitHub Issues](link)
```

## Key Features

✅ **Accepts Feature Name** - Simple command: `/document-feature <name>`
✅ **Analyzes Code** - Automatically finds relevant files
✅ **Dual Documentation** - Generates both dev and user docs
✅ **Cross-Referenced** - Links between technical and user guides
✅ **Screenshot Placeholders** - Includes TODO comments for images
✅ **Pattern Following** - Matches your existing documentation style
✅ **Organized Output** - Saves to `docs/dev/` and `docs/user/`

## Code Analysis

When you run `/document-feature <feature-name>`, Claude will:

1. **Search for files** containing the feature name in:
   - `components/` - React components
   - `app/` - Next.js pages
   - `lib/` - Utility functions
   - `types/` - TypeScript definitions
   - `hooks/` - Custom React hooks

2. **Analyze code patterns**:
   - Component props and state
   - Function signatures and return types
   - Dependencies and imports
   - User interaction flows
   - Error handling approaches

3. **Match existing patterns** by reviewing:
   - Other files in `docs/dev/`
   - Other files in `docs/user/`
   - Markdown formatting conventions
   - Section structures and headings

## Output Location

```
docs/
├── dev/
│   └── [feature-name].md          # Technical documentation
└── user/
    └── [feature-name].md          # User guide
```

Both files are automatically created and committed to the repository.
