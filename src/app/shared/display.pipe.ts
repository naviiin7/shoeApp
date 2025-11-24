import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'paymentDisplay'
})
export class PaymentDisplayPipe implements PipeTransform {
  transform(value: any): string {
    if (!value) return '';
    if (typeof value === 'string') return value;
    try {
      return value.method || JSON.stringify(value);
    } catch {
      return '';
    }
  }
}
