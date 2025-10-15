# Contributing to SkillBridge

Thank you for your interest in contributing to SkillBridge! This document provides guidelines and instructions for contributing to the project.

## 🌟 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Browser/device information

### Suggesting Features

We welcome feature suggestions! Please create an issue with:
- Clear description of the feature
- Use case and benefits
- Mockups or examples (if applicable)

### Submitting Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature-name`)
3. Make your changes
4. Test thoroughly
5. Commit with clear messages (`git commit -m "Add: feature description"`)
6. Push to your branch (`git push origin feature/your-feature-name`)
7. Open a Pull Request

## 💻 Development Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/skillbridge.git
cd skillbridge

# Install dependencies
npm install

# Start development server
npm run dev
```

## 📝 Code Style Guidelines

### JavaScript/React
- Use functional components with hooks
- Follow React best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused

### CSS/Tailwind
- Use Tailwind utility classes when possible
- Follow the existing design system
- Maintain consistent spacing and sizing
- Use custom CSS only when necessary

### File Structure
```
src/
├── components/      # React components
├── data/           # Static data files
├── App.jsx         # Main app component
├── App.css         # Global styles
└── index.js        # Entry point
```

## 🎨 Design Principles

- **Dark Theme**: Maintain the professional dark aesthetic
- **Glassmorphism**: Use glass effects consistently
- **Animations**: Keep animations smooth and purposeful
- **Responsiveness**: Test on mobile, tablet, and desktop
- **Accessibility**: Ensure all features are accessible

## 🧪 Testing

Before submitting a PR:
- Test all features you modified
- Check responsive design on different screen sizes
- Verify no console errors
- Test in different browsers (Chrome, Firefox, Safari)

## 📋 Commit Message Format

Use clear, descriptive commit messages:

```
Add: New feature or functionality
Fix: Bug fix
Update: Modify existing feature
Refactor: Code restructuring
Style: UI/CSS changes
Docs: Documentation updates
```

Example:
```
Add: Interactive progress tracking to Learning Path
Fix: Webcam permission handling in Emotion Interview
Update: Dashboard stats calculation logic
```

## 🤝 Code Review Process

1. All PRs require review before merging
2. Address review comments promptly
3. Keep PRs focused on a single feature/fix
4. Update documentation if needed

## 📚 Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [React Router Documentation](https://reactrouter.com)

## 🎯 Priority Areas

We're especially interested in contributions for:
- Real AI integration (OpenAI, Gemini API)
- Backend implementation (Node.js, MongoDB)
- Advanced emotion detection (face-api.js, TensorFlow.js)
- Speech-to-text for voice interviews
- Real-time collaboration features
- Mobile app version (React Native)

## 📧 Contact

For questions or discussions, please:
- Open an issue for bugs or features
- Start a discussion for general questions
- Email: skillbridge@example.com (for private matters)

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make SkillBridge better! 🚀
