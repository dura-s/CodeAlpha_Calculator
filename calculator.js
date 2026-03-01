// Calculator logic
document.addEventListener('DOMContentLoaded', function() {
	const previousDisplay = document.querySelector('.dura .pre');
	const currentDisplay = document.querySelector('.dura .current');
	const buttons = document.querySelectorAll('.button button');

	let expression = '';
	let result = '';

	function formatNumber(num) {
		if (isNaN(num) || num === '' || num === null) return '';
		return Number(num).toLocaleString();
	}

	function updateDisplay() {
		if (previousDisplay) previousDisplay.textContent = expression;
		if (currentDisplay) currentDisplay.textContent = result;
	}

	function clearAll() {
		expression = '';
		result = '';
		updateDisplay();
	}

	function appendValue(val) {
		let displayVal = val;
		if (val === 'X') {
			val = '*';
			displayVal = '×';
		}
		if (val === '%') {
			val = '/100';
			displayVal = '%';
		}
		if (val === '(' || val === ')') {
			displayVal = val;
		}
		// Prevent multiple operators in a row
		const lastChar = expression.slice(-1);
		if ('+-*/×%'.includes(displayVal) && '+-*/×%'.includes(lastChar)) {
			expression = expression.slice(0, -1) + displayVal;
		} else {
			expression += displayVal;
		}
		calculateResult();
		updateDisplay();
	}

	function calculateResult() {
		try {
			let evalExp = expression.replace(/×/g, '*').replace(/%/g, '/100').replace(/,/g, '');
			// Remove trailing operator for eval
			if (/[+\-*/]$/.test(evalExp)) {
				evalExp = evalExp.slice(0, -1);
			}
			// Only evaluate if parentheses are balanced
			if (evalExp.split('(').length === evalExp.split(')').length) {
				// Check for division by zero
				if (/\/0(?![\d\.])/.test(evalExp)) {
					result = 'Syntax Error';
					return;
				}
				let res = Function('return ' + evalExp)();
				if (typeof res === 'number' && !isNaN(res)) {
					// Check for Infinity or -Infinity
					if (!isFinite(res)) {
						result = 'Syntax Error';
					} else {
						result = formatNumber(res);
					}
				} else {
					result = '';
				}
			} else {
				result = '';
			}
		} catch {
			result = 'Syntax Error';
		}
	}

	function toggleSign() {
		let match = expression.match(/(-?\d+\.?\d*)$/);
		if (match) {
			let num = match[1];
			let toggled = (-parseFloat(num)).toString();
			expression = expression.replace(/(-?\d+\.?\d*)$/, toggled);
			calculateResult();
			updateDisplay();
		}
	}

	buttons.forEach(btn => {
		btn.addEventListener('click', () => {
			const value = btn.textContent;
			if (btn.classList.contains('duu')) {
				clearAll();
			} else if (btn.classList.contains('du')) {
				calculateResult();
				expression = result.replace(/,/g, '');
				updateDisplay();
			} else if (btn.classList.contains('oper') || value === 'X' || value === '%' || value === '(' || value === ')') {
				appendValue(value);
			} else if (value === '+/-') {
				toggleSign();
			} else if (value === '.') {
				appendValue('.');
			} else if (!isNaN(value)) {
				appendValue(value);
			}
		});
	});

	// Keyboard support
	document.addEventListener('keydown', function(e) {
		const key = e.key;
		if (!isNaN(key)) {
			appendValue(key);
		} else if (key === '+') {
			appendValue('+');
		} else if (key === '-') {
			appendValue('-');
		} else if (key === '*' || key === 'x' || key === 'X') {
			appendValue('X');
		} else if (key === '/') {
			appendValue('/');
		} else if (key === '%') {
			appendValue('%');
		} else if (key === '.') {
			appendValue('.');
		} else if (key === '(' || key === ')') {
			appendValue(key);
		} else if (key === 'Enter' || key === '=') {
			calculateResult();
			expression = result.replace(/,/g, '');
			updateDisplay();
		} else if (key === 'c' || key === 'C' || key === 'Escape') {
			clearAll();
		}
	});

	clearAll();
});
