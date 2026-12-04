import { Directive, HostBinding } from '@angular/core';
@Directive({
    standalone: false,
    selector: 'input[ye-input]'
})
export class InputDirective {
    @HostBinding('class.weui-input') public inputC: boolean = true;
}
