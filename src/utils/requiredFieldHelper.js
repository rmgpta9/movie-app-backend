export const requiredFieldHelper = (fieldName, expectedType) => ({
  error: (issue) => {
    if (issue.input === undefined || issue.input === "") {
      return `${fieldName} is required.`;
    }

    return `${fieldName} must be a ${expectedType}.`;
  },
});
