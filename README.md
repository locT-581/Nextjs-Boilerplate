# 🚀 Next.js Boilerplate with Git Commit Integration

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white)
![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-yellow.svg?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

**A modern, production-ready Next.js boilerplate with automated Git commit management and code quality tools**

[📖 Documentation](#-documentation) • [🚀 Quick Start](#-quick-start) • [🔧 Configuration](#-configuration) • [🤝 Contributing](#-contributing)

</div>

---

## ✨ What's This?

🎯 **Next.js Boilerplate with Git Commit Integration** is a comprehensive starter template that combines the power of Next.js 15 with professional development tools to ensure code quality, consistent commit messages, and streamlined development workflows.

Whether you're building a personal project or a team application, this boilerplate provides everything you need to get started quickly while maintaining high code standards.

### 🌟 Why Choose This Boilerplate?

- ⚡ **Lightning Fast Setup** - Get up and running in minutes
- 🎨 **Modern Tech Stack** - Next.js 15, TypeScript, Tailwind CSS
- 🔒 **Quality Assurance** - Automated linting and commit validation
- 📝 **Standardized Commits** - Conventional commits for better collaboration
- 🛠️ **Developer Experience** - Hot reload, type checking, and more
- 📚 **Well Documented** - Comprehensive guides and examples

---

## 🎯 Key Features

### 🏗️ Core Technologies

<div align="center">

| Technology | Description | Version |
|------------|-------------|---------|
| ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js) | React Framework with App Router | 15.x |
| ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript) | Type-Safe JavaScript | Latest |
| ![Tailwind](https://img.shields.io/badge/Tailwind-38B2AC?style=flat&logo=tailwind-css) | Utility-First CSS | Latest |
| ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat&logo=eslint) | Code Linting | Latest |

</div>

### 🔧 Git Commit Tools

<div align="center">

| Tool | Purpose | Status |
|------|---------|--------|
| ![commitlint](https://img.shields.io/badge/commitlint-000000?style=flat&logo=github) | Commit Message Validation | ✅ Active |
| ![lint-staged](https://img.shields.io/badge/lint--staged-000000?style=flat) | Pre-commit Linting | ✅ Active |
| ![husky](https://img.shields.io/badge/husky-000000?style=flat&logo=github) | Git Hooks | ✅ Active |
| ![Commitizen](https://img.shields.io/badge/Commitizen-000000?style=flat) | Interactive Commits | ✅ Active |

</div>

---

## 📋 Commit Rules (Conventional Commits)

> 📝 **Pro Tip**: Consistent commit messages make your project history readable and enable automatic changelog generation!

### 🎯 Supported Commit Types

| Type | Emoji | Description | Example |
|------|-------|-------------|---------|
| **feat** | ✨ | New features | `feat: add user authentication` |
| **fix** | 🐛 | Bug fixes | `fix: resolve login button styling` |
| **docs** | 📚 | Documentation | `docs: update API documentation` |
| **style** | 💅 | Code style | `style: format code with prettier` |
| **refactor** | 🔄 | Code refactoring | `refactor: simplify user validation` |
| **perf** | ⚡ | Performance | `perf: optimize database queries` |
| **test** | 🧪 | Testing | `test: add unit tests for auth` |
| **build** | 🏗️ | Build system | `build: update webpack config` |
| **ci** | 👷 | CI/CD | `ci: add GitHub Actions workflow` |
| **chore** | 🔧 | Maintenance | `chore: update dependencies` |
| **revert** | ⏪ | Revert changes | `revert: undo last commit` |

### 📝 Commit Message Format

```bash
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

**✨ Examples:**
```bash
feat: add dark mode toggle
fix: resolve memory leak in component
docs: update installation guide
```

---

## � Quick Start

### ⚡ Get Started in 3 Steps

1. **Clone & Install** 📦
```bash
git clone <repository-url>
cd core-fe
npm install
```

2. **Setup Git Hooks** 🎣
```bash
npx husky install
```

3. **Start Developing** 🔥
```bash
npm run dev
```

🎉 **That's it!** Your development environment is ready!

<div align="center">

![Development Server](https://img.shields.io/badge/Development_Server-Running-00C853?style=for-the-badge&logo=next.js)

**Open [http://localhost:3000](http://localhost:3000) in your browser**

</div>

---

## 📝 Creating Commits

### 🎮 Method 1: Interactive Commitizen (Recommended)

```bash
npm run commit
```

**What happens:**
- 🎯 Select commit type from menu
- 📝 Enter description
- 🔍 Optional body and footer
- ✅ Automatic formatting

### ⌨️ Method 2: Manual Commit

```bash
git add .
git commit -m "feat: add new feature"
```

> ⚠️ **Important**: Manual commits must follow conventional format or they'll be rejected!

---

## 🔧 Configuration

### ⚙️ Commitlint Configuration

Create `.commitlintrc.js`:

```javascript
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build', 'chore', 'ci', 'docs', 'feat',
        'fix', 'perf', 'refactor', 'revert', 'style', 'test'
      ]
    ]
  }
};
```

### 🎯 Lint-staged Setup

Add to `package.json`:

```json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,css,md}": [
      "prettier --write"
    ]
  }
}
```

### 🪝 Husky Git Hooks

**Automatic Quality Gates:**
- 🔍 **pre-commit**: Runs lint-staged
- 📝 **commit-msg**: Validates commit format
- 🚀 **pre-push**: Additional checks (configurable)

---

## 📚 Available Scripts

### 🛠️ Development Commands

```bash
# Core Development
npm run dev          # 🚀 Start development server
npm run build        # 🏗️ Build for production
npm run start        # 🌐 Start production server

# Code Quality
npm run lint         # 🔍 Run ESLint
npm run type-check   # 📝 TypeScript checking

# Git Workflow
npm run commit       # 🎮 Interactive commit
npm run prepare      # 🎣 Setup husky hooks
```

### 🧪 Testing Commands

```bash
npm run test         # 🧪 Run all tests
npm run test:watch   # � Watch mode testing
npm run test:coverage # 📊 Generate coverage report
```

---

## 🔍 Quality Assurance Workflow

```mermaid
graph TD
    A[👨‍💻 Developer Codes] --> B[📝 Stage Changes]
    B --> C[🔍 Pre-commit Hook]
    C --> D{✅ Code Quality?}
    D -->|Yes| E[📋 Commit Message]
    D -->|No| F[🔧 Fix Issues]
    F --> B
    E --> G[📝 Commit-msg Hook]
    G --> H{✅ Valid Format?}
    H -->|Yes| I[✅ Commit Success]
    H -->|No| J[❌ Commit Rejected]
    J --> E
```

**Automated Checks:**
- 🎨 **Code Formatting** - Prettier
- 🔍 **Linting** - ESLint
- 📝 **Commit Validation** - commitlint
- 🧪 **Type Checking** - TypeScript

---

## 📖 Documentation & Resources

### 📚 Official Documentation

<div align="center">

| Resource | Link | Description |
|----------|------|-------------|
| Next.js | [📖 Docs](https://nextjs.org/docs) | Framework documentation |
| TypeScript | [📖 Handbook](https://www.typescriptlang.org/docs/) | TypeScript guide |
| Tailwind CSS | [📖 Docs](https://tailwindcss.com/docs) | CSS framework docs |
| Conventional Commits | [📋 Spec](https://conventionalcommits.org/) | Commit standard |

</div>

### 🛠️ Development Tools

- **commitlint** - [🔗 GitHub](https://github.com/conventional-changelog/commitlint)
- **husky** - [🔗 GitHub](https://github.com/typicode/husky)
- **lint-staged** - [🔗 GitHub](https://github.com/okonet/lint-staged)
- **Commitizen** - [🔗 GitHub](https://github.com/commitizen/cz-cli)

---

## 🤝 Contributing

We ❤️ contributions! Here's how you can help:

### 📋 Contribution Checklist

- [ ] Fork the repository
- [ ] Create feature branch (`git checkout -b feature/amazing-feature`)
- [ ] Follow conventional commits (`npm run commit`)
- [ ] Ensure tests pass (`npm run test`)
- [ ] Update documentation if needed
- [ ] Submit Pull Request

### 🎯 Development Workflow

```bash
# 1. Create feature branch
git checkout -b feature/your-feature

# 2. Make changes and commit
npm run commit

# 3. Push changes
git push origin feature/your-feature

# 4. Create Pull Request
# 🎉 Celebrate your contribution!
```

---

## 🌟 Project Showcase

### 📊 Project Stats

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/your-username/core-fe?style=social)
![GitHub forks](https://img.shields.io/github/forks/your-username/core-fe?style=social)
![GitHub issues](https://img.shields.io/github/issues/your-username/core-fe?style=social)
![GitHub PRs](https://img.shields.io/github/issues-pr/your-username/core-fe?style=social)

</div>

### 🏆 Features Highlights

- ✅ **Zero Config** - Works out of the box
- ✅ **Type Safe** - Full TypeScript support
- ✅ **Modern Stack** - Latest Next.js features
- ✅ **Quality First** - Automated code quality
- ✅ **Developer Friendly** - Great DX
- ✅ **Production Ready** - Optimized for production

---

## 📄 License

<div align="center">

**This project is licensed under the MIT License**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

*Made with ❤️ by the development community*

</div>

---

<div align="center">

**Happy Coding! 🎉**

[⬆️ Back to Top](#-nextjs-boilerplate-with-git-commit-integration)

</div>
