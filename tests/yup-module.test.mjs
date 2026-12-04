import assert from 'node:assert/strict';
import { test } from 'node:test';
import '@angular/compiler';
import { createEnvironmentInjector, importProvidersFrom, Injector } from '@angular/core';
import { ANIMATION_MODULE_TYPE, provideAnimations, provideNoopAnimations } from '@angular/platform-browser/animations';
import { YupModule } from 'yeui';

for (const [mode, providers] of [
    ['BrowserAnimations', provideAnimations()],
    ['NoopAnimations', provideNoopAnimations()]
]) {
    test(`a lazy-loaded YupModule inherits ${mode} from the application`, (t) => {
        const root = createEnvironmentInjector(providers, Injector.NULL);
        t.after(() => root.destroy());
        const feature = createEnvironmentInjector([importProvidersFrom(YupModule)], root);
        try {
            assert.equal(feature.get(ANIMATION_MODULE_TYPE), mode);
            assert.equal(feature.get(ANIMATION_MODULE_TYPE, null, { self: true }), null);
        } finally {
            feature.destroy();
        }
    });
}
