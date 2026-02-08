const validateTitle = (title) => {
    return title && title.length >= 3 && title.length <= 200;
};

const validateContent = (content) => {
    return content && content.length >= 10;
};

const validateCategory = (category) => {
    const validCategories = ["tech", "travel", "food", "lifestyle"];
    return validCategories.includes(category);
};

exports.validateCreatePost = (data) => {
    const errors = {};

    if (!data.title || !validateTitle(data.title)) {
        errors.title = "Title must be between 3 and 200 characters";
    }

    if (!data.content || !validateContent(data.content)) {
        errors.content = "Content must be at least 10 characters";
    }

    if (!data.category || !validateCategory(data.category)) {
        errors.category = "Category must be one of: tech, travel, food, lifestyle";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};

exports.validateUpdatePost = (data) => {
    const errors = {};

    if (data.title && !validateTitle(data.title)) {
        errors.title = "Title must be between 3 and 200 characters";
    }

    if (data.content && !validateContent(data.content)) {
        errors.content = "Content must be at least 10 characters";
    }

    if (data.category && !validateCategory(data.category)) {
        errors.category = "Category must be one of: tech, travel, food, lifestyle";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
};
