export default [
    {
        files: ["**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                console: "readonly",
                process: "readonly"
            }
        },
        rules: {
            // Add rules here if needed
        }
    }
];
