import { context, propagation, trace } from '@opentelemetry/api';
import { AsyncLocalStorageContextManager } from '@opentelemetry/context-async-hooks';
import {
    CompositePropagator,
    W3CBaggagePropagator,
    W3CTraceContextPropagator
} from '@opentelemetry/core';
import type { TracerProvider } from '@opentelemetry/sdk-trace';

export function registerTracer(provider: TracerProvider): void {
    trace.setGlobalTracerProvider(provider);
    context.setGlobalContextManager(
        new AsyncLocalStorageContextManager().enable()
    );
    propagation.setGlobalPropagator(
        new CompositePropagator({
            propagators: [
                new W3CTraceContextPropagator(),
                new W3CBaggagePropagator()
            ]
        })
    );
}

export async function shutdownTracer(provider: TracerProvider): Promise<void> {
    await provider.shutdown();
    trace.disable();
    propagation.disable();
    context.disable();
}
