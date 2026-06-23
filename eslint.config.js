export default [
    {
        files: ["**/*.js"],
        rules: {
            "no-unused-vars": "warn",
            "no-console": "off",
        },
        languageOptions: {
            globals: {
                console: "readonly",
                process: "readonly"
            }
        }
    }
];
