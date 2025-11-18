---
description: Automatically generate technical documentation for developers AND user guides for end users when adding a new feature
---

# Document Feature Command

When you add a new feature, this command automatically generates:
1. **`docs/dev/[feature-name].md`** - Technical documentation for developers
2. **`docs/user/[feature-name].md`** - User-friendly guide for end users

## Usage

```
/document-feature
```

Then tell Claude about your feature:
- What feature you implemented
- Which branch(es) contain the implementation
- Any specific aspects to document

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

1. **Analyze** - Examines code across branch(es)
2. **Extract** - Identifies components, patterns, user flows
3. **Generate** - Creates both technical and user documentation
4. **Organize** - Saves to proper directories with clear structure

## Example

After implementing a data export feature:

```
/document-feature

I just implemented a data export feature on branch feature-data-export.
Please generate both technical docs and user guides.
```

**Generates:**
- `docs/dev/data-export.md` - Technical implementation details
- `docs/user/data-export.md` - How-to guide for users

## Documentation Structure

### Technical Doc Template
```
# [Feature Name] - Technical Documentation

## Overview
- What it does
- Architecture diagram
- Key components

## Implementation
- Code structure
- State management
- API/interfaces

## Technical Details
- Performance metrics
- Security considerations
- Dependencies

## Developer Guide
- Setup/integration
- Testing
- Extending the feature
```

### User Guide Template
```
# [Feature Name] - User Guide

## What is [Feature]?
- Plain English explanation
- Use cases

## Getting Started
- Quick start (3-5 steps)
- Screenshots

## How to Use
- Step-by-step tutorials
- Examples

## Tips & Tricks
- Best practices
- Advanced usage

## Troubleshooting
- Common issues
- FAQ
```

## Benefits

✅ **Saves Time** - Auto-generates both docs simultaneously
✅ **Consistency** - Standardized format across features
✅ **Complete** - Covers both technical and user perspectives
✅ **Up-to-date** - Generated from actual implementation
✅ **Professional** - Well-structured, comprehensive documentation

## Options

**Compare multiple implementations:**
```
/document-feature

Compare implementations across:
- feature-v1 (simple)
- feature-v2 (advanced)
- feature-v3 (cloud)
```

**Focus on specific aspect:**
```
/document-feature --focus=security

Document the security aspects of [feature] in detail.
```

## Output Location

```
docs/
├── dev/
│   └── [feature-name].md          # Technical documentation
└── user/
    └── [feature-name].md          # User guide
```

Both files are automatically created and committed to the repository.
