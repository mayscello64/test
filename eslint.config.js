export default [
    {
        files: ["**/*.js"],
        languageOptions: {
            globals: {
                console: "readonly",
                process: "readonly",
            },
        },
        rules: {
            "no-unused-vars": "warn",
            "no-console": "off",
        },
    },
];
