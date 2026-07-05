export default [
    {
        files: ["**/*.js"],
        rules: {
            "no-console": "off"
        },
        languageOptions: {
            globals: {
                console: "readonly",
                process: "readonly"
            }
        }
    }
];
