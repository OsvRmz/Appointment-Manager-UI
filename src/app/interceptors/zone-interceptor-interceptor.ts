import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { NgZone } from '@angular/core';
import { tap } from 'rxjs/operators';

export const zoneInterceptor: HttpInterceptorFn = (req, next) => {
  const ngZone = inject(NgZone);
  return next(req).pipe(
    tap(() => ngZone.run(() => {})) 
  );
};