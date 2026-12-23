import { test } from 'vitest';
import {
    cbComplex,
    invalidComplex,
    joiComplex,
    validComplex,
    yupComplex,
    zodComplex
} from './schemas/index.js';

test('Complex "Create Order" (valid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbComplex.validate(validComplex);
        }),
        bench('zod', () => {
            zodComplex.safeParse(validComplex);
        }),
        bench('yup', () => {
            yupComplex.validateSync(validComplex);
        }),
        bench('joi', () => {
            joiComplex.validate(validComplex);
        }),
        { time: 500 }
    );
});

test('Complex "Create Order" (invalid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbComplex.validate(invalidComplex);
        }),
        bench('zod', () => {
            zodComplex.safeParse(invalidComplex);
        }),
        bench('yup', () => {
            try {
                yupComplex.validateSync(invalidComplex);
            } catch {}
        }),
        bench('joi', () => {
            joiComplex.validate(invalidComplex);
        }),
        { time: 500 }
    );
});
