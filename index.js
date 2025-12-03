/**
 * Demo Node.js Application
 * Entry point for the application
 */

/**
 * Placeholder function to demonstrate basic structure
 * @param {string} name - The name to greet
 * @returns {string} A greeting message
 */
function greet(name) {
  return `Hello, ${name}!`;
}

// Export the function for use in other modules
module.exports = { greet };

// Example usage (uncomment to test)
// console.log(greet('World'));
