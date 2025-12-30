const isValidVPA = (vpa) => {
    // Basic regex for VPA: alphanumeric/dot/underscore @ alphanumeric/dot
    const vpaRegex = /^[\w.-]+@[\w.-]+$/;
    return vpaRegex.test(vpa);
};

module.exports = { isValidVPA };
