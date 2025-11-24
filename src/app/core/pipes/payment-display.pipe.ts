import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'paymentDisplay',
  pure: true
})
export class PaymentDisplayPipe implements PipeTransform {
  transform(value: any): string {
    if (!value) return '—';
    // common patterns
    if (typeof value === 'string') return value;
    if (typeof value === 'object') {
      // card object
      if (value.card && value.card.last4) {
        return `${value.method || 'Card'} •••• ${value.card.last4}`;
      }
      // basic fields
      if (value.type) {
        if (value.type.toLowerCase().includes('card') && value.last4) {
          return `${value.type} •••• ${value.last4}`;
        }
        return value.type;
      }
      // if it looks like a token or gateway
      if (value.gateway) return value.gateway;
      // fallback to JSON short
      try {
        const keys = Object.keys(value);
        if (keys.length === 0) return '—';
        // prefer readable keys
        if (value.method) return value.method;
        const summary = keys.slice(0, 3).map(k => `${k}:${String(value[k])}`).join(', ');
        return summary.length > 80 ? (summary.slice(0, 77) + '...') : summary;
      } catch {
        return '[object]';
      }
    }
    return String(value);
  }
}
