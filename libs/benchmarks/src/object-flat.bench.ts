import { test } from 'vitest';
import {
    cbObjectFlat,
    invalidObjectFlat,
    joiObjectFlat,
    validObjectFlat,
    yupObjectFlat,
    zodObjectFlat
} from './schemas/index.js';

test('Flat object validation (valid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbObjectFlat.validate(validObjectFlat);
        }),
        bench('zod', () => {
            zodObjectFlat.safeParse(validObjectFlat);
        }),
        bench('yup', () => {
            yupObjectFlat.validateSync(validObjectFlat);
        }),
        bench('joi', () => {
            joiObjectFlat.validate(validObjectFlat);
        }),
        { time: 500 }
    );
});

test('Flat object validation (invalid input)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbObjectFlat.validate(invalidObjectFlat);
        }),
        bench('zod', () => {
            zodObjectFlat.safeParse(invalidObjectFlat);
        }),
        bench('yup', () => {
            try {
                yupObjectFlat.validateSync(invalidObjectFlat);
            } catch {}
        }),
        bench('joi', () => {
            joiObjectFlat.validate(invalidObjectFlat);
        }),
        { time: 500 }
    );
});
