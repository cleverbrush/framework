import { test } from 'vitest';
import {
    cbUnion,
    invalidUnion,
    joiUnion,
    validUnionText,
    validUnionVideo,
    yupUnion,
    zodUnion
} from './schemas/index.js';

test('Union — match first branch (text)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbUnion.validate(validUnionText as any);
        }),
        bench('zod', () => {
            zodUnion.safeParse(validUnionText);
        }),
        bench('yup', () => {
            yupUnion.validateSync(validUnionText);
        }),
        bench('joi', () => {
            joiUnion.validate(validUnionText);
        }),
        { time: 500 }
    );
});

test('Union — match last branch (video)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbUnion.validate(validUnionVideo as any);
        }),
        bench('zod', () => {
            zodUnion.safeParse(validUnionVideo);
        }),
        bench('yup', () => {
            yupUnion.validateSync(validUnionVideo);
        }),
        bench('joi', () => {
            joiUnion.validate(validUnionVideo);
        }),
        { time: 500 }
    );
});

test('Union — no match (invalid)', async ({ bench }) => {
    await bench.compare(
        bench('@cleverbrush/schema', () => {
            cbUnion.validate(invalidUnion as any);
        }),
        bench('zod', () => {
            zodUnion.safeParse(invalidUnion);
        }),
        bench('yup', () => {
            try {
                yupUnion.validateSync(invalidUnion);
            } catch {}
        }),
        bench('joi', () => {
            joiUnion.validate(invalidUnion);
        }),
        { time: 500 }
    );
});
