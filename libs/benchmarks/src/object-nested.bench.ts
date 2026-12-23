import { test } from 'vitest';
import {
    cbObjectNested,
    invalidObjectNested,
    joiObjectNested,
    validObjectNested,
    yupObjectNested,
    zodObjectNested
} from './schemas/index.js';

test('Nested object validation (valid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbObjectNested.validate(validObjectNested);
        }),
        bench('zod', () => {
            zodObjectNested.safeParse(validObjectNested);
        }),
        bench('yup', () => {
            yupObjectNested.validateSync(validObjectNested);
        }),
        bench('joi', () => {
            joiObjectNested.validate(validObjectNested);
        }),
        { time: 500 }
    );
});

test('Nested object validation (invalid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbObjectNested.validate(invalidObjectNested);
        }),
        bench('zod', () => {
            zodObjectNested.safeParse(invalidObjectNested);
        }),
        bench('yup', () => {
            try {
                yupObjectNested.validateSync(invalidObjectNested);
            } catch {}
        }),
        bench('joi', () => {
            joiObjectNested.validate(invalidObjectNested);
        }),
        { time: 500 }
    );
});
