import { test } from 'vitest';
import {
    cbNumber,
    cbString,
    invalidNumber,
    invalidString,
    joiNumber,
    joiString,
    validNumber,
    validString,
    yupNumber,
    yupString,
    zodNumber,
    zodString
} from './schemas/index.js';

test('String validation (valid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbString.validate(validString);
        }),
        bench('zod', () => {
            zodString.safeParse(validString);
        }),
        bench('yup', () => {
            yupString.validateSync(validString);
        }),
        bench('joi', () => {
            joiString.validate(validString);
        }),
        { time: 500 }
    );
});

test('String validation (invalid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbString.validate(invalidString);
        }),
        bench('zod', () => {
            zodString.safeParse(invalidString);
        }),
        bench('yup', () => {
            try {
                yupString.validateSync(invalidString);
            } catch {}
        }),
        bench('joi', () => {
            joiString.validate(invalidString);
        }),
        { time: 500 }
    );
});

test('Number validation (valid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbNumber.validate(validNumber);
        }),
        bench('zod', () => {
            zodNumber.safeParse(validNumber);
        }),
        bench('yup', () => {
            yupNumber.validateSync(validNumber);
        }),
        bench('joi', () => {
            joiNumber.validate(validNumber);
        }),
        { time: 500 }
    );
});

test('Number validation (invalid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbNumber.validate(invalidNumber);
        }),
        bench('zod', () => {
            zodNumber.safeParse(invalidNumber);
        }),
        bench('yup', () => {
            try {
                yupNumber.validateSync(invalidNumber);
            } catch {}
        }),
        bench('joi', () => {
            joiNumber.validate(invalidNumber);
        }),
        { time: 500 }
    );
});
