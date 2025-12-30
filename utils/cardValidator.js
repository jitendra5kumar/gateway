// Luhn Algorithm for Credit Card Validation
const isValidLuhn = (number) => {
    if (!number) return false;

    // Remove all non-digits
    const digits = number.toString().replace(/\D/g, '');

    let sum = 0;
    let isEven = false;

    // Loop through values starting at the rightmost side
    for (let i = digits.length - 1; i >= 0; i--) {
        let n = parseInt(digits.charAt(i), 10);

        if (isEven) {
            n *= 2;
            if (n > 9) {
                n -= 9;
            }
        }

        sum += n;
        isEven = !isEven;
    }

    return (sum % 10) === 0;
};

const isValidExpiry = (expiryDate) => {
    // Expect MM/YY
    if (!/^\d{2}\/\d{2}$/.test(expiryDate)) return false;

    const [month, year] = expiryDate.split('/').map(num => parseInt(num, 10));
    const now = new Date();
    const currentYear = parseInt(now.getFullYear().toString().substr(-2));
    const currentMonth = now.getMonth() + 1; // 1-12

    if (month < 1 || month > 12) return false;

    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;

    return true;
};

module.exports = { isValidLuhn, isValidExpiry };
