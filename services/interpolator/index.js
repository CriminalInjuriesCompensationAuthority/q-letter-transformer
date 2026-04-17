'use strict';

function interpolate({ template, data }) {
    const IF_TOKEN = /\{\{\{\s*if\s+([\w-]+)\s*\}\}\}([\s\S]*?)\{\{\{\s*endif\s*\}\}\}/g;
    const VALUE_TOKEN = /\{\{\{\s*([\w-]+)\s*\}\}\}/g;

    const json = JSON.stringify(template);

    const withConditionals = json.replace(IF_TOKEN, (_, key, content) => {
        return data[key] != null ? content : '';
    });

    const replaced = withConditionals.replace(VALUE_TOKEN, (_, key) => {
        return data[key] ?? '';
    });

    return JSON.parse(replaced);
}

module.exports = interpolate;