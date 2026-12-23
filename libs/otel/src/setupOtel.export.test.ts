import { once } from 'node:events';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { context, logs, metrics, propagation, trace } from '@opentelemetry/api';
import { expect, it } from 'vitest';
import { setupOtel } from './setupOtel.js';

it.each([true, false])(
    'flushes OTLP signals on shutdown with traces and logs enabled=%s',
    async enabled => {
        const received = new Map<string, string>();
        await using collector = createServer((request, response) => {
            let body = '';
            request.setEncoding('utf8');
            request.on('data', chunk => {
                body += chunk;
            });
            request.on('end', () => {
                received.set(request.url ?? '/', body);
                response.setHeader('content-type', 'application/json');
                response.end('{}');
            });
        });
        collector.listen(0, '127.0.0.1');
        await once(collector, 'listening');
        const { port } = collector.address() as AddressInfo;
        const handle = setupOtel({
            serviceName: 'export-test',
            otlpEndpoint: `http://127.0.0.1:${port}`,
            disableTraces: !enabled,
            disableLogs: !enabled
        });

        try {
            trace.getTracer('test').startSpan('shutdown-span').end();
            logs.getLogger('test').emit({ body: 'shutdown-log' });
            metrics.getMeter('test').createCounter('shutdown-counter').add(1);
            await handle.shutdown();

            expect(received.get('/v1/metrics')).toContain('shutdown-counter');
            if (enabled) {
                expect(received.get('/v1/traces')).toContain('shutdown-span');
                expect(received.get('/v1/logs')).toContain('shutdown-log');
            } else {
                expect([...received.keys()]).toEqual(['/v1/metrics']);
            }
        } finally {
            await handle.shutdown();
            logs.disable();
            metrics.disable();
            trace.disable();
            propagation.disable();
            context.disable();
        }
    }
);
