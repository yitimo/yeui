import { DialogContainerComponent } from './container';
import { ContainerRef } from '../base/container.ref';
import { Subject, filter, take } from 'rxjs';

let uniqueId = 0;

export class DialogRef<T> {
    public componentInstance: T;
    private afterClosed = new Subject<any>();
    private result: any;
    constructor(
        private containerRef: ContainerRef,
        private containerComponent: DialogContainerComponent,
        private readonly id: string = `yup-dialog-${uniqueId++}`
    ) {
        containerComponent.animationStateChange.pipe(
            filter(event => event.phaseName === 'done' && event.toState === 'exit'),
            take(1)
        )
        .subscribe(() => {
            this.containerRef.removeComponent();
            this.afterClosed.next(this.result);
            this.afterClosed.complete();
            this.componentInstance = null!;
        });
    }
    public close(result?: any) {
        // 执行关闭动画
        this.result = result;
        this.containerComponent._startExitAnimation();
    }
    public afterClose() {
        // 订阅关闭事件
        return this.afterClosed.asObservable();
    }
}
