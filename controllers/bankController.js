const Bank = require('../models/Bank');

const getBanks = async (req, res) => {
    try {
        const banks = await Bank.find({ userId: req.user._id });
        res.json(banks);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const addBank = async (req, res) => {
    try {
        const { bankName, accountHolderName, accountNumber, ifscCode, upiId, isDefault } = req.body;

        if (isDefault) {
            await Bank.updateMany({ userId: req.user._id }, { isDefault: false });
        }

        const bank = await Bank.create({
            userId: req.user._id,
            bankName,
            accountHolderName,
            accountNumber,
            ifscCode,
            upiId,
            isDefault
        });
        res.status(201).json(bank);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateBank = async (req, res) => {
    try {
        const bank = await Bank.findById(req.params.id);
        if (!bank || bank.userId.toString() !== req.user._id.toString()) {
            return res.status(404).json({ message: 'Bank not found' });
        }

        const { bankName, accountHolderName, accountNumber, ifscCode, upiId, isDefault } = req.body;

        if (isDefault) {
            await Bank.updateMany({ userId: req.user._id }, { isDefault: false });
        }

        bank.bankName = bankName || bank.bankName;
        bank.accountHolderName = accountHolderName || bank.accountHolderName;
        bank.accountNumber = accountNumber || bank.accountNumber;
        bank.ifscCode = ifscCode || bank.ifscCode;
        bank.upiId = upiId || bank.upiId;
        bank.isDefault = isDefault !== undefined ? isDefault : bank.isDefault;

        await bank.save();
        res.json(bank);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteBank = async (req, res) => {
    try {
        const bank = await Bank.findById(req.params.id);
        if (!bank || bank.userId.toString() !== req.user._id.toString()) {
            return res.status(404).json({ message: 'Bank not found' });
        }
        await bank.deleteOne();
        res.json({ message: 'Bank removed' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getBanks,
    addBank,
    updateBank,
    deleteBank
};
