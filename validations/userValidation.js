const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validateUsername = (username) => {
    return username && username.length >= 3 && username.length <= 30;
};

exports.validateUpdateProfile = (data) => {
    const errors = {};

    if (data.username && !validateUsername(data.username)) {
        errors.username = "Username must be between 3 and 30 characters";
    }

    if (data.email && !validateEmail(data.email)) {
        errors.email = "Please provide a valid email";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
