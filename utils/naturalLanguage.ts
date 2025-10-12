import { evaluate } from 'mathjs';

const solveLinearEquation = (equation: string): string => {
    const parts = equation.replace(/\s/g, '').split('=');
    if (parts.length !== 2) {
        throw new Error('Invalid equation');
    }

    const lhs = parts[0];
    const rhs = parts[1];

    const variableMatch = lhs.match(/[a-zA-Z]/);
    if (!variableMatch) {
        throw new Error('No variable found in equation');
    }
    const variable = variableMatch[0];

    const coefficientMatch = lhs.match(new RegExp(`(-?\\d*\\.?\\d*)${variable}`));
    let a = 1;
    if (coefficientMatch && coefficientMatch[1]) {
        if (coefficientMatch[1] === '-') {
            a = -1;
        } else {
            a = parseFloat(coefficientMatch[1]);
        }
    }

    const constantTermMatch = lhs.replace(new RegExp(`(-?\\d*\\.?\\d*)${variable}`), '').match(/-?\d+\.?\d*/);
    let b = 0;
    if (constantTermMatch) {
        b = parseFloat(constantTermMatch[0]);
    }

    const c = evaluate(rhs);

    const result = (c - b) / a;

    return `${variable} = ${result}`;
};

const numberWords: { [key: string]: string } = {
    'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4',
    'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9',
};

export const processNaturalLanguage = (query: string): string => {
    let expression = query.toLowerCase();

    if (expression.includes('=')) {
        return solveLinearEquation(expression);
    }

    // Replace number words with numbers
    for (const word in numberWords) {
        expression = expression.replace(new RegExp(word, 'g'), numberWords[word]);
    }

    // Replace words with operators
    expression = expression.replace(/plus/g, '+');
    expression = expression.replace(/minus/g, '-');
    expression = expression.replace(/times/g, '*');
    expression = expression.replace(/divided by/g, '/');

    // Handle simple questions
    if (expression.startsWith('what is')) {
        expression = expression.substring('what is'.length).trim();
    }

    return expression;
};
