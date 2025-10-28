// Password Strength Checker - Main JavaScript File

class PasswordStrengthChecker {
    constructor() {
        this.passwordInput = document.getElementById('passwordInput');
        this.togglePassword = document.getElementById('togglePassword');
        this.strengthFill = document.getElementById('strengthFill');
        this.strengthText = document.getElementById('strengthText');
        this.requirementsGrid = document.getElementById('requirementsGrid');
        this.passwordInfo = document.getElementById('passwordInfo');
        this.suggestions = document.getElementById('suggestions');
        this.suggestionsList = document.getElementById('suggestionsList');
        
        // Password generator elements
        this.lengthSlider = document.getElementById('lengthSlider');
        this.lengthDisplay = document.getElementById('lengthDisplay');
        this.includeUppercase = document.getElementById('includeUppercase');
        this.includeLowercase = document.getElementById('includeLowercase');
        this.includeNumbers = document.getElementById('includeNumbers');
        this.includeSymbols = document.getElementById('includeSymbols');
        this.generatePassword = document.getElementById('generatePassword');
        this.generatedPassword = document.getElementById('generatedPassword');
        this.copyPassword = document.getElementById('copyPassword');
        
        this.commonPasswords = new Set([
            'password', '123456', '123456789', 'qwerty', 'abc123', 'password123',
            'admin', 'letmein', 'welcome', 'monkey', '1234567890', 'password1',
            'qwerty123', 'dragon', 'master', 'hello', 'freedom', 'whatever',
            'qazwsx', 'trustno1', '654321', 'jordan23', 'harley', 'password1',
            'superman', 'qwertyuiop', '121212', '000000', '123qwe', '1q2w3e4r',
            'aa123456', 'q1w2e3r4t5', 'iloveyou', '654321', '666666', '987654321',
            '123', '1234', '12345', '1234567', '12345678', '1234567890'
        ]);
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateLengthDisplay();
    }
    
    setupEventListeners() {
        // Password input events
        this.passwordInput.addEventListener('input', () => this.checkPasswordStrength());
        this.passwordInput.addEventListener('focus', () => this.showSuggestions());
        
        // Toggle password visibility
        this.togglePassword.addEventListener('click', () => this.togglePasswordVisibility());
        
        // Password generator events
        this.lengthSlider.addEventListener('input', () => this.updateLengthDisplay());
        this.generatePassword.addEventListener('click', () => this.generateNewPassword());
        this.copyPassword.addEventListener('click', () => this.copyGeneratedPassword());
        
        // Auto-check when generated password is used
        this.generatedPassword.addEventListener('input', () => this.checkPasswordStrength());
    }
    
    checkPasswordStrength() {
        const password = this.passwordInput.value;
        const strength = this.calculateStrength(password);
        
        this.updateStrengthMeter(strength);
        this.updateRequirements(password);
        this.updatePasswordInfo(password, strength);
        this.updateSuggestions(password, strength);
    }
    
    calculateStrength(password) {
        if (!password) {
            return { score: 0, level: 'none', text: 'Enter a password' };
        }
        
        let score = 0;
        const checks = this.getPasswordChecks(password);
        
        // Length scoring
        if (password.length >= 8) score += 1;
        if (password.length >= 12) score += 1;
        if (password.length >= 16) score += 1;
        if (password.length >= 20) score += 1;
        
        // Character variety scoring
        if (checks.hasUppercase) score += 1;
        if (checks.hasLowercase) score += 1;
        if (checks.hasNumbers) score += 1;
        if (checks.hasSpecial) score += 1;
        
        // Pattern penalties
        if (checks.hasRepeating) score -= 1;
        if (checks.hasSequential) score -= 1;
        if (checks.isCommon) score -= 2;
        if (checks.hasOnlyNumbers) score -= 1;
        if (checks.hasOnlyLetters) score -= 1;
        
        // Entropy bonus
        const entropy = this.calculateEntropy(password);
        if (entropy > 50) score += 1;
        if (entropy > 70) score += 1;
        
        // Determine strength level
        score = Math.max(0, Math.min(score, 10));
        
        let level, text;
        if (score <= 2) {
            level = 'very-weak';
            text = 'Very Weak';
        } else if (score <= 4) {
            level = 'weak';
            text = 'Weak';
        } else if (score <= 6) {
            level = 'fair';
            text = 'Fair';
        } else if (score <= 8) {
            level = 'good';
            text = 'Good';
        } else {
            level = 'strong';
            text = 'Strong';
        }
        
        return { score, level, text, checks, entropy };
    }
    
    getPasswordChecks(password) {
        return {
            hasUppercase: /[A-Z]/.test(password),
            hasLowercase: /[a-z]/.test(password),
            hasNumbers: /\d/.test(password),
            hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
            hasRepeating: /(.)\1{2,}/.test(password),
            hasSequential: this.hasSequentialChars(password),
            isCommon: this.commonPasswords.has(password.toLowerCase()),
            hasOnlyNumbers: /^\d+$/.test(password),
            hasOnlyLetters: /^[a-zA-Z]+$/.test(password)
        };
    }
    
    hasSequentialChars(password) {
        const sequences = ['abcdefghijklmnopqrstuvwxyz', '0123456789', 'qwertyuiopasdfghjklzxcvbnm'];
        const lowerPassword = password.toLowerCase();
        
        for (const seq of sequences) {
            for (let i = 0; i <= seq.length - 3; i++) {
                const substr = seq.substring(i, i + 3);
                if (lowerPassword.includes(substr)) return true;
            }
        }
        return false;
    }
    
    calculateEntropy(password) {
        let charset = 0;
        if (/[a-z]/.test(password)) charset += 26;
        if (/[A-Z]/.test(password)) charset += 26;
        if (/\d/.test(password)) charset += 10;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) charset += 32;
        
        return Math.log2(Math.pow(charset, password.length));
    }
    
    updateStrengthMeter(strength) {
        this.strengthFill.className = `strength-fill ${strength.level}`;
        this.strengthText.className = `strength-text ${strength.level}`;
        this.strengthText.textContent = strength.text;
    }
    
    updateRequirements(password) {
        const checks = this.getPasswordChecks(password);
        const requirements = {
            length: password.length >= 8,
            uppercase: checks.hasUppercase,
            lowercase: checks.hasLowercase,
            number: checks.hasNumbers,
            special: checks.hasSpecial,
            common: !checks.isCommon
        };
        
        Object.entries(requirements).forEach(([key, isValid]) => {
            const element = this.requirementsGrid.querySelector(`[data-requirement="${key}"]`);
            if (element) {
                element.classList.toggle('valid', isValid);
                const icon = element.querySelector('i');
                icon.className = isValid ? 'fas fa-check' : 'fas fa-times';
            }
        });
    }
    
    updatePasswordInfo(password, strength) {
        document.getElementById('lengthValue').textContent = password.length;
        document.getElementById('entropyValue').textContent = `${Math.round(strength.entropy)} bits`;
        document.getElementById('crackTime').textContent = this.estimateCrackTime(strength.entropy);
    }
    
    estimateCrackTime(entropy) {
        const attemptsPerSecond = 1e9; // 1 billion attempts per second
        const totalCombinations = Math.pow(2, entropy);
        const secondsToCrack = totalCombinations / (2 * attemptsPerSecond);
        
        if (secondsToCrack < 1) return 'Instant';
        if (secondsToCrack < 60) return `${Math.round(secondsToCrack)} seconds`;
        if (secondsToCrack < 3600) return `${Math.round(secondsToCrack / 60)} minutes`;
        if (secondsToCrack < 86400) return `${Math.round(secondsToCrack / 3600)} hours`;
        if (secondsToCrack < 31536000) return `${Math.round(secondsToCrack / 86400)} days`;
        if (secondsToCrack < 3153600000) return `${Math.round(secondsToCrack / 31536000)} years`;
        return `${Math.round(secondsToCrack / 3153600000)} centuries`;
    }
    
    updateSuggestions(password, strength) {
        const suggestions = [];
        
        if (password.length < 8) {
            suggestions.push('Use at least 8 characters');
        } else if (password.length < 12) {
            suggestions.push('Consider using 12+ characters for better security');
        }
        
        if (!strength.checks.hasUppercase) {
            suggestions.push('Add uppercase letters (A-Z)');
        }
        
        if (!strength.checks.hasLowercase) {
            suggestions.push('Add lowercase letters (a-z)');
        }
        
        if (!strength.checks.hasNumbers) {
            suggestions.push('Include numbers (0-9)');
        }
        
        if (!strength.checks.hasSpecial) {
            suggestions.push('Add special characters (!@#$%^&*)');
        }
        
        if (strength.checks.isCommon) {
            suggestions.push('Avoid common passwords and dictionary words');
        }
        
        if (strength.checks.hasRepeating) {
            suggestions.push('Avoid repeating characters');
        }
        
        if (strength.checks.hasSequential) {
            suggestions.push('Avoid sequential characters (abc, 123)');
        }
        
        if (strength.checks.hasOnlyNumbers) {
            suggestions.push('Mix letters and numbers');
        }
        
        if (strength.checks.hasOnlyLetters) {
            suggestions.push('Include numbers and special characters');
        }
        
        if (suggestions.length === 0) {
            suggestions.push('Great password! Consider using a password manager to store it securely.');
        }
        
        this.suggestionsList.innerHTML = suggestions.map(suggestion => `<li>${suggestion}</li>`).join('');
    }
    
    showSuggestions() {
        this.suggestions.style.display = 'block';
    }
    
    togglePasswordVisibility() {
        const isPassword = this.passwordInput.type === 'password';
        this.passwordInput.type = isPassword ? 'text' : 'password';
        this.togglePassword.innerHTML = isPassword ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
    }
    
    updateLengthDisplay() {
        this.lengthDisplay.textContent = this.lengthSlider.value;
    }
    
    generateNewPassword() {
        const length = parseInt(this.lengthSlider.value);
        const options = {
            uppercase: this.includeUppercase.checked,
            lowercase: this.includeLowercase.checked,
            numbers: this.includeNumbers.checked,
            symbols: this.includeSymbols.checked
        };
        
        const password = this.generatePasswordString(length, options);
        this.generatedPassword.value = password;
        this.passwordInput.value = password;
        this.checkPasswordStrength();
        
        // Animate the generate button
        this.generatePassword.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.generatePassword.style.transform = 'scale(1)';
        }, 150);
    }
    
    generatePasswordString(length, options) {
        let charset = '';
        if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (options.numbers) charset += '0123456789';
        if (options.symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        if (!charset) {
            charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        }
        
        let password = '';
        for (let i = 0; i < length; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        
        return password;
    }
    
    async copyGeneratedPassword() {
        const password = this.generatedPassword.value;
        if (!password) return;
        
        try {
            await navigator.clipboard.writeText(password);
            
            // Visual feedback
            const originalText = this.copyPassword.innerHTML;
            this.copyPassword.innerHTML = '<i class="fas fa-check"></i>';
            this.copyPassword.style.background = '#28a745';
            
            setTimeout(() => {
                this.copyPassword.innerHTML = originalText;
                this.copyPassword.style.background = '#28a745';
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            this.generatedPassword.select();
            document.execCommand('copy');
            
            // Visual feedback
            const originalText = this.copyPassword.innerHTML;
            this.copyPassword.innerHTML = '<i class="fas fa-check"></i>';
            this.copyPassword.style.background = '#28a745';
            
            setTimeout(() => {
                this.copyPassword.innerHTML = originalText;
                this.copyPassword.style.background = '#28a745';
            }, 2000);
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PasswordStrengthChecker();
});

// Add some additional utility functions
window.PasswordUtils = {
    // Check if password is in common passwords list
    isCommonPassword: (password) => {
        const commonPasswords = new Set([
            'password', '123456', '123456789', 'qwerty', 'abc123', 'password123',
            'admin', 'letmein', 'welcome', 'monkey', '1234567890', 'password1'
        ]);
        return commonPasswords.has(password.toLowerCase());
    },
    
    // Calculate password entropy
    calculateEntropy: (password) => {
        let charset = 0;
        if (/[a-z]/.test(password)) charset += 26;
        if (/[A-Z]/.test(password)) charset += 26;
        if (/\d/.test(password)) charset += 10;
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) charset += 32;
        
        return Math.log2(Math.pow(charset, password.length));
    },
    
    // Generate a secure password
    generateSecurePassword: (length = 16, includeSymbols = true) => {
        let charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        let password = '';
        for (let i = 0; i < length; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        
        return password;
    }
};

