# Password Strength Checker 🔐

A modern, interactive web application for checking password strength and generating secure passwords. Built with vanilla HTML, CSS, and JavaScript.

## Features ✨

- **Real-time Password Analysis**: Instant feedback on password strength as you type
- **Comprehensive Security Checks**: Validates length, character variety, patterns, and common passwords
- **Visual Strength Meter**: Color-coded strength indicator with smooth animations
- **Password Generator**: Create secure passwords with customizable options
- **Entropy Calculation**: Shows password entropy and estimated crack time
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations and transitions

## Security Features 🛡️

- Checks for uppercase and lowercase letters
- Validates presence of numbers and special characters
- Detects common passwords and dictionary words
- Identifies repeating and sequential character patterns
- Calculates password entropy for security assessment
- Estimates time required to crack the password

## Getting Started 🚀

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (optional, for development server)

### Installation

1. **Clone or download** this repository to your local machine
2. **Open the project folder** in your file explorer
3. **Double-click** on `index.html` to open in your default browser

### Development Setup (Optional)

If you want to run a local development server:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or use the simple HTTP server
npm start
```

The application will open automatically in your browser at `http://localhost:3000`

## Usage 📖

### Checking Password Strength

1. **Enter a password** in the input field
2. **View real-time feedback** on the strength meter
3. **Check requirements** to see what's missing
4. **Read suggestions** for improving your password
5. **Review security info** including entropy and crack time

### Generating Secure Passwords

1. **Adjust the length** using the slider (8-32 characters)
2. **Select character types** you want to include:
   - Uppercase letters (A-Z)
   - Lowercase letters (a-z)
   - Numbers (0-9)
   - Special symbols (!@#$%^&*)
3. **Click "Generate Password"** to create a new secure password
4. **Copy the password** using the copy button

## File Structure 📁

```
password-strength-checker/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── package.json        # Project configuration
└── README.md          # This file
```

## Technical Details 🔧

### Password Strength Algorithm

The application uses a comprehensive scoring system:

- **Length scoring**: 1-4 points based on password length
- **Character variety**: 1 point each for uppercase, lowercase, numbers, special chars
- **Pattern penalties**: Deductions for repeating, sequential, or common patterns
- **Entropy bonus**: Additional points for high entropy values

### Security Considerations

- **No data transmission**: All password analysis happens locally in your browser
- **No storage**: Passwords are not saved or transmitted anywhere
- **Client-side only**: No server required, works offline
- **Modern crypto**: Uses Web Crypto API for secure random generation

## Browser Support 🌐

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contributing 🤝

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## License 📄

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments 🙏

- Font Awesome for the beautiful icons
- Google Fonts for the Inter font family
- The security community for password best practices

## Security Notice ⚠️

This tool is for educational and personal use. While it provides helpful guidance, always follow your organization's password policies and consider using a reputable password manager for storing sensitive passwords.

---

**Happy Password Creating!** 🔐✨

