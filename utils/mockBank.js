// Simulates UPI and QR Payment Bank Response

const processUPIRequest = async (vpa, amount) => {
    return new Promise((resolve, reject) => {
        // Simulate network delay (2 seconds)
        setTimeout(() => {
            if (!vpa || !vpa.includes('@')) {
                return reject({
                    status: 'failed',
                    code: 'INVALID_VPA',
                    message: 'Invalid UPI ID format'
                });
            }

            // SIMULATION RULES

            // 1. Decline if VPA is 'failure@upi'
            if (vpa === 'failure@upi') {
                return resolve({
                    status: 'declined', // UPI Collect declined by user
                    message: 'Payment Request Declined by User',
                    transactionId: 'UPI_' + Math.random().toString(36).substr(2, 9).toUpperCase()
                });
            }

            // 2. Success for all other VPAs
            return resolve({
                status: 'success',
                message: 'Payment Approved via UPI',
                transactionId: 'UPI_' + Math.random().toString(36).substr(2, 9).toUpperCase()
            });

        }, 2000);
    });
};

const verifyQRStatus = async (qrId) => {
    // Simulates checking if the user has scanned and paid the QR code
    return new Promise((resolve) => {
        // Randomly return success or pending
        // For demo, we'll assume it succeeds after a few checks or we can force it
        // Let's make it always success for demo simplicity if called
        resolve({
            status: 'success',
            transactionId: 'QR_' + Math.random().toString(36).substr(2, 9).toUpperCase()
        });
    });
};

module.exports = { processUPIRequest, verifyQRStatus };
