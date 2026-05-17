const input = document.getElementById('passwordInput');
const toggleBtn = document.getElementById('toggleBtn');
const strengthBar = document.getElementById('strengthBar');
const strengthLabel = document.getElementById('strengthLabel');
const charCount = document.getElementById('charCount');
const bonusMessage = document.getElementById('bonusMessage');
const suggestionsList = document.getElementById('suggestionsList');

// Core: Length-based classification (assignment rule)
function getStrength(length) {
    if (length === 0) return { level: 'Empty', width: 0, color: '#ff4d4d' };
    if (length < 6) return { level: 'Weak', width: 20, color: '#ff4d4d' };
    if (length <= 10) return { level: 'Medium', width: 60, color: '#ffc107' };
    return { level: 'Strong', width: 100, color: '#4caf50' };
}

// Generate suggestions based on length and special character
function generateSuggestions(length, hasSpecial) {
    const suggestions = [];

    if (length === 0) return suggestions; // no suggestions when empty

    // Length-based advice (strictly following assignment rules)
    if (length < 6) {
        suggestions.push(`Add ${6 - length} more character${6 - length > 1 ? 's' : ''} to reach Medium strength.`);
    } else if (length <= 10) {
        suggestions.push(`Add ${11 - length} more character${11 - length > 1 ? 's' : ''} to become Strong.`);
    } else {
        suggestions.push('Your password length is already Strong.');
    }

    // Bonus: special character advice
    if (!hasSpecial) {
        suggestions.push('Add a special character (!@#$%^&*) for extra security.');
    } else {
        suggestions.push('Great! Your password includes a special character.');
    }

    return suggestions;
}

function updateUI() {
    const password = input.value;
    const len = password.length;
    charCount.textContent = len;

    const { level, width, color } = getStrength(len);
    strengthBar.style.width = `${width}%`;
    strengthBar.style.background = width > 0 ? color : 'transparent';
    strengthLabel.textContent = level;
    strengthLabel.style.color = color;

    // Bonus: special character check using .includes()
    const specialChars = ['!', '@', '#', '$', '%', '^', '&', '*'];
    let hasSpecial = specialChars.some(c => password.includes(c));

    // Bonus message
    if (password === '') {
        bonusMessage.textContent = '';
        bonusMessage.className = 'bonus';
    } else if (hasSpecial) {
        bonusMessage.textContent = '✦ Contains special character';
        bonusMessage.className = 'bonus special';
    } else {
        bonusMessage.textContent = '✧ No special character';
        bonusMessage.className = 'bonus';
    }

    // Render suggestions
    const suggestions = generateSuggestions(len, hasSpecial);
    suggestionsList.innerHTML = suggestions.map(s => `<li>${s}</li>`).join('');
}

// Show/Hide toggle
toggleBtn.addEventListener('click', () => {
    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
    input.setAttribute('type', type);
    toggleBtn.querySelector('.eye-icon').textContent = type === 'password' ? '👁️' : '🙈';
});

// Real-time update
input.addEventListener('input', updateUI);

// Initial state
updateUI();