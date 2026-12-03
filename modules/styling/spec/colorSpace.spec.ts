import {colorSpace} from '../lib/colorSpace';

// These specs assert the *runtime* output of `colorSpace`, where `darken` supplies its generic
// `black` / `0` fallbacks. The real token values (e.g. `oklch(...)`, `0.18`) are injected as
// fallbacks at build time by `@workday/canvas-kit-styling-transform`, which is covered separately
// by `modules/styling-transform/spec/utils/handleColorSpace.spec.ts`.
describe('CSS color-mix Functions', () => {
  describe('darken', () => {
    it('should return color-mix of darkening of a color', () => {
      const color = '--cnvs-sys-color-surface-alt-strong';
      const fallback = '--cnvs-sys-color-bg-alt-strong';
      const mixinColor = '--cnvs-sys-color-surface-overlay-mixin';
      const mixinValue = '--cnvs-sys-opacity-surface-hover';
      const expected = colorSpace.darken({color, fallback, mixinColor, mixinValue});

      expect(expected).toBe(
        `color-mix(in srgb, var(${color}, var(${fallback})) , var(${mixinColor}, black) calc(var(${mixinValue}, 0) * 100%))`
      );
    });
  });
  describe('hover', () => {
    it('should return color-mix of hover state using accent tokens', () => {
      const color = '--cnvs-sys-color-brand-accent-primary';
      const fallback = '--cnvs-brand-primary-base';
      const colorType = 'accent';

      const expected = colorSpace.hover({color, fallback, colorType});

      expect(expected).toBe(
        `color-mix(in srgb, var(${color}, var(${fallback})) , var(--cnvs-sys-color-${colorType}-overlay-mixin, black) calc(var(--cnvs-sys-opacity-${colorType}-hover, 0) * 100%))`
      );
    });
    it('should return color-mix of hover state using surface tokens', () => {
      const color = '--cnvs-sys-color-brand-surface-primary-default';
      const fallback = '--cnvs-brand-primary-base';
      const colorType = 'surface';

      const expected = colorSpace.hover({color, fallback, colorType});

      expect(expected).toBe(
        `color-mix(in srgb, var(${color}, var(${fallback})) , var(--cnvs-sys-color-${colorType}-overlay-mixin, black) calc(var(--cnvs-sys-opacity-${colorType}-hover, 0) * 100%))`
      );
    });
  });
  describe('pressed', () => {
    it('should return color-mix of pressed state using accent tokens', () => {
      const color = '--cnvs-sys-color-brand-accent-primary';
      const fallback = '--cnvs-brand-primary-base';
      const colorType = 'accent';

      const expected = colorSpace.pressed({color, fallback, colorType});

      expect(expected).toBe(
        `color-mix(in srgb, var(${color}, var(${fallback})) , var(--cnvs-sys-color-${colorType}-overlay-mixin, black) calc(var(--cnvs-sys-opacity-${colorType}-pressed, 0) * 100%))`
      );
    });
    it('should return color-mix of pressed state using surface tokens', () => {
      const color = '--cnvs-sys-color-brand-surface-primary-default';
      const fallback = '--cnvs-brand-primary-base';
      const colorType = 'surface';

      const expected = colorSpace.pressed({color, fallback, colorType});

      expect(expected).toBe(
        `color-mix(in srgb, var(${color}, var(${fallback})) , var(--cnvs-sys-color-${colorType}-overlay-mixin, black) calc(var(--cnvs-sys-opacity-${colorType}-pressed, 0) * 100%))`
      );
    });
  });
});
