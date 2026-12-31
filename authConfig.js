const chabi = process.env.JWT_SECRET;

if (!chabi) {
    throw new Error('JWT_SECRET environment variable is required');
}

module.exports = { chabi };
        