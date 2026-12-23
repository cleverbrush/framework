import { LogLevel } from '@cleverbrush/log';
import { context, trace } from '@opentelemetry/api';
import {
    InMemorySpanExporter,
    SimpleSpanProcessor,
    TracerProvider
} from '@opentelemetry/sdk-trace';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { registerTracer, shutdownTracer } from '../../test-fixtures/tracer.js';
import { traceEnricher } from './trace.js';

const exporter = new InMemorySpanExporter();
const provider = new TracerProvider({
    spanProcessors: [new SimpleSpanProcessor({ exporter })]
});

beforeAll(() => registerTracer(provider));
afterAll(() => shutdownTracer(provider));

const baseEvent = {
    timestamp: new Date(),
    level: LogLevel.Information,
    messageTemplate: 't',
    renderedMessage: 't',
    properties: { existing: 1 }
};

describe('traceEnricher', () => {
    it('adds TraceId/SpanId/TraceFlags when a span is active', () => {
        const enricher = traceEnricher();
        const tracer = trace.getTracer('t');
        const span = tracer.startSpan('work');
        let enriched: ReturnType<typeof enricher>;
        context.with(trace.setSpan(context.active(), span), () => {
            enriched = enricher({ ...baseEvent });
        });
        span.end();
        expect(enriched!.properties.TraceId).toBe(span.spanContext().traceId);
        expect(enriched!.properties.SpanId).toBe(span.spanContext().spanId);
        expect(enriched!.properties.TraceFlags).toBe(
            span.spanContext().traceFlags
        );
        // Doesn't mutate input
        expect(enriched!.properties.existing).toBe(1);
    });

    it('returns the event unchanged when no span is active', () => {
        const enricher = traceEnricher();
        const out = enricher({ ...baseEvent });
        expect(out.properties.TraceId).toBeUndefined();
        expect(out.properties.SpanId).toBeUndefined();
    });

    it('returns the event unchanged when active span has no traceId', () => {
        const enricher = traceEnricher();
        const tracer = trace.getTracer('t');
        const span = tracer.startSpan('work');
        // Override spanContext to return no traceId
        const originalCtx = span.spanContext.bind(span);
        span.spanContext = () => ({ ...originalCtx(), traceId: '' });
        let out: ReturnType<typeof enricher>;
        context.with(trace.setSpan(context.active(), span), () => {
            out = enricher({ ...baseEvent });
        });
        span.end();
        expect(out!.properties.TraceId).toBeUndefined();
    });
});
