import {
    createComponent,
    EnvironmentInjector,
    ApplicationRef,
    Injector,
    ComponentRef,
    EmbeddedViewRef
} from '@angular/core';
import { ComponentType, ContainerConfig, CONTAINER_DATA } from './common';

export class RootRef {
    private disposeFn: (() => void) | null;
    private isDisposed: boolean = false;
    constructor(
        private rootDOM: HTMLElement,
        private environmentInjector: EnvironmentInjector,
        private appRef: ApplicationRef,
        private injector: Injector
    ) {}
    /**
     * 创建出弹窗容器组件并添加到弹出层
     * @param containerComponent 弹窗容器组件
     */
    public attach<T>(
        containerComponent: ComponentType<T>,
        containerConfig: ContainerConfig
    ) {
        const componentRef = createComponent(containerComponent, {
            environmentInjector: this.environmentInjector,
            elementInjector: Injector.create({
                parent: this.injector,
                providers: [{ provide: CONTAINER_DATA, useValue: containerConfig || {} }]
            })
        });
        this.appRef.attachView(componentRef.hostView);
        this.setDisposeFn(() => {
          this.appRef.detachView(componentRef.hostView);
          componentRef.destroy();
        });
        this.rootDOM.appendChild(this.getComponentRootNode(componentRef));
        componentRef.changeDetectorRef.detectChanges();
        return componentRef;
    }

    /**
     * 执行提前配置好的移除方法
     * 完成后重置移除方法
     */
    public dispose(): void {
        if (this.disposeFn) {
            this.disposeFn();
            this.disposeFn = null;
        }
        this.isDisposed = true;
    }
    /**
     * 设置移除弹窗容器时的方法
     */
    private setDisposeFn(fn: () => void) {
        this.disposeFn = fn;
    }
    /**
     * 根据组件拿到DOM中的节点
     */
    private getComponentRootNode(componentRef: ComponentRef<any>): HTMLElement {
        return (componentRef.hostView as EmbeddedViewRef<any>).rootNodes[0] as HTMLElement;
    }
}
