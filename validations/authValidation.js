const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validatePassword = (password) => {
    return password && password.length >= 6;
};

const validateUsername = (username) => {
    return username && username.length >= 3 && username.length <= 30;
};

exports.validateRegister = (data) => {
    const errors = {};

    if (!data.username || !validateUsername(data.username)) {
        errors.username = "Username must be between 3 and 30 characters";
    }

    if (!data.email || !validateEmail(data.email)) {
        errors.email = "Please provide a valid email";
    }

    if (!data.password || !validatePassword(data.password)) {
        errors.password = "Password must be at least 6 characters";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};

exports.validateLogin = (data) => {
    const errors = {};

    if (!data.email || !validateEmail(data.email)) {
        errors.email = "Please provide a valid email";
    }

    if (!data.password) {
        errors.password = "Password is required";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
