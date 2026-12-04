import { Directive, Injector, ViewContainerRef, ComponentRef } from '@angular/core';
import { ComponentType } from './common';

@Directive({
    standalone: false,
    selector: '[yupHost]',
})
export class ContainerHostDirective {
    constructor(
        private viewContainerRef: ViewContainerRef
    ) {}
    public attachComponent<T>(component: ComponentType<T>, injector: Injector): ComponentRef<T> {
        return this.viewContainerRef.createComponent(component, { injector });
    }
}
