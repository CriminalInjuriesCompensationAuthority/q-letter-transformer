'use strict';

const interpolate = require('./index.js');

describe('interpolate', () => {
    test('replaces a single placeholder in a string value', () => {
        const template = { title: 'Hello {{{name}}}' };
        const data = { name: 'Barry' };

        const result = interpolate({ template, data });

        expect(result).toEqual({ title: 'Hello Barry' });
    });

    test('replaces multiple placeholders in the same string', () => {
        const template = { title: 'Hello {{{first}}} {{{last}}}' };
        const data = { first: 'Barry', last: 'Piccinni' };

        const result = interpolate({ template, data });

        expect(result).toEqual({ title: 'Hello Barry Piccinni' });
    });

    test('replaces placeholders across nested objects', () => {
        const template = {
            letter: {
                subject: 'Case {{{caseId}}}',
                body: 'Dear {{{name}}}'
            }
        };
        const data = { caseId: 'ABC123', name: 'Barry' };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            letter: {
                subject: 'Case ABC123',
                body: 'Dear Barry'
            }
        });
    });

    test('replaces placeholders inside arrays', () => {
        const template = {
            lines: ['Hello {{{name}}}', 'Ref: {{{ref}}}']
        };
        const data = { name: 'Barry', ref: 'XYZ999' };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            lines: ['Hello Barry', 'Ref: XYZ999']
        });
    });

    test('does not change values that contain no placeholders', () => {
        const template = { title: 'Hello world', count: 3, ok: true, nil: null };
        const data = { name: 'Barry' };

        const result = interpolate({ template, data });

        expect(result).toEqual(template);
    });

    test('supports whitespace inside placeholder braces', () => {
        const template = { title: 'Hello {{{   name   }}}' };
        const data = { name: 'Barry' };

        const result = interpolate({ template, data });

        expect(result).toEqual({ title: 'Hello Barry' });
    });

    test('does not mutate the original template object', () => {
        const template = { title: 'Hello {{{name}}}' };
        const data = { name: 'Barry' };

        const before = JSON.parse(JSON.stringify(template));
        interpolate({ template, data });

        expect(template).toEqual(before);
    });

    test('replaces repeated occurrences of the same placeholder', () => {
        const template = { title: '{{{name}}} / {{{name}}} / {{{name}}}' };
        const data = { name: 'Barry' };

        const result = interpolate({ template, data });

        expect(result).toEqual({ title: 'Barry / Barry / Barry' });
    });

    test('replaces missing placeholders with an empty string', () => {
        const template = { title: 'Hello {{{name}}} {{{missing}}}' };
        const data = { name: 'Barry' };

        const result = interpolate({ template, data });

        expect(result).toEqual({ title: 'Hello Barry ' });
    });

    test('renders conditional block when value is defined', () => {
        const template = {
            body: 'Start {{{if paragraph2}}}<p>{{{paragraph2}}}</p>{{{endif}}} End'
        };
        const data = { paragraph2: 'Second paragraph' };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            body: 'Start <p>Second paragraph</p> End'
        });
    });

    test('skips conditional block when value is undefined', () => {
        const template = {
            body: 'Start {{{if paragraph2}}}<p>{{{paragraph2}}}</p>{{{endif}}} End'
        };
        const data = {};

        const result = interpolate({ template, data });

        expect(result).toEqual({
            body: 'Start  End'
        });
    });

    test('skips conditional block when value is null', () => {
        const template = {
            body: 'Start {{{if paragraph2}}}<p>{{{paragraph2}}}</p>{{{endif}}} End'
        };
        const data = { paragraph2: null };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            body: 'Start  End'
        });
    });

    test('renders conditional block when value is an empty string', () => {
        const template = {
            body: 'Start {{{if paragraph2}}}<p>{{{paragraph2}}}</p>{{{endif}}} End'
        };
        const data = { paragraph2: '' };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            body: 'Start <p></p> End'
        });
    });

    test('renders conditional block when value is false', () => {
        const template = {
            body: 'Value: {{{if flag}}}{{{flag}}}{{{endif}}}'
        };
        const data = { flag: false };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            body: 'Value: false'
        });
    });

    test('renders conditional block when value is zero', () => {
        const template = {
            body: 'Count: {{{if count}}}{{{count}}}{{{endif}}}'
        };
        const data = { count: 0 };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            body: 'Count: 0'
        });
    });

    test('supports whitespace inside conditional tags', () => {
        const template = {
            body: 'Start {{{   if    paragraph2   }}}<p>{{{paragraph2}}}</p>{{{   endif   }}} End'
        };
        const data = { paragraph2: 'Second paragraph' };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            body: 'Start <p>Second paragraph</p> End'
        });
    });

    test('supports multiple conditional blocks in the same string', () => {
        const template = {
            body: [
                '<p>{{{paragraph1}}}</p>',
                '{{{if paragraph2}}}<p>{{{paragraph2}}}</p>{{{endif}}}',
                '{{{if paragraph3}}}<p>{{{paragraph3}}}</p>{{{endif}}}'
            ].join('')
        };
        const data = {
            paragraph1: 'First',
            paragraph2: 'Second'
        };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            body: '<p>First</p><p>Second</p>'
        });
    });

    test('supports conditionals across nested objects', () => {
        const template = {
            letter: {
                body: 'Hello {{{name}}}. {{{if extra}}}Extra: {{{extra}}}.{{{endif}}}'
            }
        };
        const data = {
            name: 'Barry',
            extra: 'More detail'
        };

        const result = interpolate({ template, data });

        expect(result).toEqual({
            letter: {
                body: 'Hello Barry. Extra: More detail.'
            }
        });
    });
});