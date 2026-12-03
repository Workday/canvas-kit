import {CacheProvider, Theme, ThemeProvider} from '@emotion/react';
import * as React from 'react';

import {createStyles, cssVar, getCache} from '@workday/canvas-kit-styling';
import {base, brand, system} from '@workday/canvas-tokens-web';

import {
  CanvasProviderTheme,
  CanvasThemingScope,
  EmotionCanvasTheme,
  PartialEmotionCanvasTheme,
  defaultCanvasTheme,
  getTheme,
  isNumericalTheme,
  resolveThemingScope,
  useTheme,
} from './theming';
import {
  hasExplicitSemanticPalette,
  writeBrandScopeSemantic,
  writeNumericalTheme,
  writeSemanticTheme,
} from './theming/brandScope';
import {sanaCanvasProviderTheme} from './theming/sanaTheme';

/**
 * Context for providing brand CSS variables to popup containers.
 * This carries the resolved CSS variable style map from CanvasProvider
 * to usePopupStack for proper popup theming, regardless of whether
 * a numerical or legacy theme is used.
 */
export const CanvasBrandStyleContext = React.createContext<React.CSSProperties>({});

/**
 * Context for providing the `data-theme` value to popup containers.
 *
 * Token stylesheets scope their variables to an attribute selector (e.g. Sana's
 * `[data-theme="sana-canvas"]` block defines ~300 variables — palette, shape, depth, type).
 * Portaled popups render under `document.body`, outside the `CanvasProvider` wrapper, so they
 * never inherit a nested `data-theme` and none of those variables resolve. Forwarding the
 * attribute itself lets the popup container match the same selector, so the whole theme applies
 * through normal cascade — rather than trying to mirror every variable as an inline style.
 */
export const CanvasThemeAttributeContext = React.createContext<string | undefined>(undefined);

export interface CanvasProviderProps {
  /**
   * ⚠️ Only use this prop if you intent to to theme a part of your application that is different from global theming.
   * For more information, view our [Theming Docs](https://workday.github.io/canvas-kit/?path=/docs/features-theming-overview--docs#scoped-theming).
   *
   * While we support theme overrides, we advise to use global theming via CSS Variables.
   */
  theme?: CanvasProviderTheme;
  /**
   * How partial theme input expands. Default `'brand'`.
   *
   * **Numerical `brand` shape:** `'brand'` applies the `primary['600']` shortcut
   * (PrimaryButton + selected states). `'full'` writes each ramp key literally with
   * no shortcuts. Other `brand.*` keys always map 1:1 to CSS variables.
   *
   * **Legacy `canvas.palette` shape:** `'brand'` = primary.main shortcut only.
   * `'full'` = auto-generated ramps + broad `system.color.brand.*` forwarding.
   *
   * @default 'brand'
   */
  themeScope?: CanvasThemingScope;
}

/**
 * CSS variables for the old v2 brand token names. `@workday/canvas-tokens-web` v5 no longer
 * exports these, but `CanvasProvider` still writes them so themes built on the old branding
 * structure keep working.
 *
 * These must stay string literals. `createStyles` is statically analyzed at build time by
 * `@workday/canvas-kit-styling-transform`, which can resolve a literal-typed constant but not a
 * value returned from a helper function.
 */
const oldBrandToken = {
  commonAlertInner: '--cnvs-brand-common-alert-inner',
  commonAlertOuter: '--cnvs-brand-common-alert-outer',
  commonErrorInner: '--cnvs-brand-common-error-inner',
  commonFocusOutline: '--cnvs-brand-common-focus-outline',
  neutralAccent: '--cnvs-brand-neutral-accent',
  neutralDarkest: '--cnvs-brand-neutral-darkest',
  neutralDark: '--cnvs-brand-neutral-dark',
  neutralBase: '--cnvs-brand-neutral-base',
  neutralLight: '--cnvs-brand-neutral-light',
  neutralLighter: '--cnvs-brand-neutral-lighter',
  neutralLightest: '--cnvs-brand-neutral-lightest',
  successAccent: '--cnvs-brand-success-accent',
  successDarkest: '--cnvs-brand-success-darkest',
  successDark: '--cnvs-brand-success-dark',
  successBase: '--cnvs-brand-success-base',
  successLight: '--cnvs-brand-success-light',
  successLighter: '--cnvs-brand-success-lighter',
  successLightest: '--cnvs-brand-success-lightest',
  errorAccent: '--cnvs-brand-error-accent',
  errorDarkest: '--cnvs-brand-error-darkest',
  errorDark: '--cnvs-brand-error-dark',
  errorBase: '--cnvs-brand-error-base',
  errorLight: '--cnvs-brand-error-light',
  errorLighter: '--cnvs-brand-error-lighter',
  errorLightest: '--cnvs-brand-error-lightest',
  alertAccent: '--cnvs-brand-alert-accent',
  alertDarkest: '--cnvs-brand-alert-darkest',
  alertDark: '--cnvs-brand-alert-dark',
  alertBase: '--cnvs-brand-alert-base',
  alertLight: '--cnvs-brand-alert-light',
  alertLighter: '--cnvs-brand-alert-lighter',
  alertLightest: '--cnvs-brand-alert-lightest',
  primaryAccent: '--cnvs-brand-primary-accent',
  primaryDarkest: '--cnvs-brand-primary-darkest',
  primaryDark: '--cnvs-brand-primary-dark',
  primaryBase: '--cnvs-brand-primary-base',
  primaryLight: '--cnvs-brand-primary-light',
  primaryLighter: '--cnvs-brand-primary-lighter',
  primaryLightest: '--cnvs-brand-primary-lightest',
} as const;

/**
 * If you wish to reset the theme to the default, apply this class on the CanvasProvider.
 */
export const defaultBranding = createStyles({
  [oldBrandToken.commonAlertInner]: base.amber400,
  [oldBrandToken.commonAlertOuter]: base.amber500,
  [oldBrandToken.commonErrorInner]: base.red500,
  [oldBrandToken.commonFocusOutline]: base.blue500,
  [oldBrandToken.neutralAccent]: base.neutral0,
  [oldBrandToken.neutralDarkest]: base.slate800,
  [oldBrandToken.neutralDark]: base.slate700,
  [oldBrandToken.neutralBase]: base.slate600,
  [oldBrandToken.neutralLight]: base.slate200,
  [oldBrandToken.neutralLighter]: base.slate50,
  [oldBrandToken.neutralLightest]: base.slate25,
  [oldBrandToken.successAccent]: base.neutral0,
  [oldBrandToken.successDarkest]: base.green800,
  [oldBrandToken.successDark]: base.green700,
  [oldBrandToken.successBase]: base.green600,
  [oldBrandToken.successLight]: base.green200,
  [oldBrandToken.successLighter]: base.green50,
  [oldBrandToken.successLightest]: base.green25,
  [oldBrandToken.errorAccent]: base.neutral0,
  [oldBrandToken.errorDarkest]: base.red800,
  [oldBrandToken.errorDark]: base.red700,
  [oldBrandToken.errorBase]: base.red600,
  [oldBrandToken.errorLight]: base.red200,
  [oldBrandToken.errorLighter]: base.red50,
  [oldBrandToken.errorLightest]: base.red25,
  [oldBrandToken.alertAccent]: base.neutral900,
  [oldBrandToken.alertDarkest]: base.amber600,
  [oldBrandToken.alertDark]: base.amber500,
  [oldBrandToken.alertBase]: base.amber400,
  [oldBrandToken.alertLight]: base.amber200,
  [oldBrandToken.alertLighter]: base.amber50,
  [oldBrandToken.alertLightest]: base.amber25,
  [oldBrandToken.primaryAccent]: base.neutral0,
  [oldBrandToken.primaryDarkest]: base.blue800,
  [oldBrandToken.primaryDark]: base.blue700,
  [oldBrandToken.primaryBase]: base.blue600,
  [oldBrandToken.primaryLight]: base.blue200,
  [oldBrandToken.primaryLighter]: base.blue50,
  [oldBrandToken.primaryLightest]: base.blue25,
  [brand.gradient.primary]:
    `linear-gradient(90deg, ${cssVar(oldBrandToken.primaryBase, brand.primary600)} 0%, ${cssVar(oldBrandToken.primaryDark, brand.primary700)} 100%)`,

  [system.color.brand.focus.primary]: cssVar(oldBrandToken.commonFocusOutline, brand.common.focus),
  [system.color.brand.border.primary]: cssVar(oldBrandToken.commonFocusOutline, brand.common.focus),
  [system.color.brand.accent.primary]: cssVar(oldBrandToken.primaryBase, brand.primary600),
  ...(system.color.brand.accent.action
    ? {[system.color.brand.accent.action]: cssVar(oldBrandToken.primaryBase, brand.primary600)}
    : {}),
  [system.color.brand.accent.critical]: cssVar(oldBrandToken.errorBase, brand.critical600),
  [system.color.brand.accent.caution]: cssVar(oldBrandToken.alertBase, brand.caution400),
  [system.color.brand.accent.positive]: cssVar(oldBrandToken.successBase, brand.positive600),
  [system.color.brand.fg.primary.default]: cssVar(oldBrandToken.primaryBase, brand.primary600),
  [system.color.brand.fg.primary.strong]: cssVar(oldBrandToken.primaryDark, brand.primary700),
  [system.color.brand.fg.critical.default]: cssVar(oldBrandToken.errorBase, brand.critical600),
  [system.color.brand.fg.critical.strong]: cssVar(oldBrandToken.errorDark, brand.critical400),
  [system.color.brand.fg.caution.default]: cssVar(oldBrandToken.alertDarkest, brand.caution600),
  [system.color.brand.fg.caution.strong]: cssVar(oldBrandToken.alertDarkest, brand.caution600),
  [system.color.brand.fg.positive.default]: cssVar(oldBrandToken.successBase, brand.positive600),
  [system.color.brand.fg.positive.strong]: cssVar(oldBrandToken.successDark, brand.positive700),
  [system.color.brand.fg.selected]: cssVar(oldBrandToken.primaryDark, brand.primary700),
  [system.color.brand.focus.critical]: cssVar(oldBrandToken.errorDark, brand.critical700),
  [system.color.brand.border.critical]: cssVar(oldBrandToken.errorBase, brand.critical600),
  ...(system.color.brand.focus.caution
    ? {
        [system.color.brand.focus.caution.inner]: cssVar(
          oldBrandToken.commonAlertInner,
          brand.common.caution.inner
        ),
        [system.color.brand.focus.caution.outer]: cssVar(oldBrandToken.alertDark, brand.caution500),
      }
    : {}),
  [system.color.brand.border.caution]: cssVar(oldBrandToken.alertDark, brand.caution500),
  [system.color.brand.surface.primary.default]: cssVar(
    oldBrandToken.primaryLightest,
    brand.primary25
  ),
  [system.color.brand.surface.primary.strong]: cssVar(
    oldBrandToken.primaryLighter,
    brand.primary50
  ),
  [system.color.brand.surface.critical.default]: cssVar(
    oldBrandToken.errorLightest,
    brand.critical25
  ),
  [system.color.brand.surface.critical.strong]: cssVar(
    oldBrandToken.errorLighter,
    brand.critical50
  ),
  [system.color.brand.surface.caution.default]: cssVar(
    oldBrandToken.alertLightest,
    brand.caution25
  ),
  [system.color.brand.surface.caution.strong]: cssVar(oldBrandToken.alertLighter, brand.caution50),
  [system.color.brand.surface.positive.default]: cssVar(
    oldBrandToken.successLightest,
    brand.positive25
  ),
  [system.color.brand.surface.positive.strong]: cssVar(
    oldBrandToken.successLighter,
    brand.positive50
  ),
  [system.color.brand.surface.selected]: cssVar(oldBrandToken.primaryLighter, brand.primary400),
});

/** Pure function — safe to call outside React hooks (e.g. usePopupStack). */
export function canvasThemeToCssVars(
  theme: CanvasProviderTheme | undefined,
  elemProps: React.HTMLAttributes<HTMLElement>,
  options?: {
    themeScope?: CanvasThemingScope;
    filledSemanticTheme?: EmotionCanvasTheme;
  }
) {
  const className = elemProps.className || '';
  const style: React.CSSProperties = {...(elemProps.style || {})};
  const scope = options?.themeScope ?? resolveThemingScope(theme);

  if (!theme) {
    return {...elemProps, className, style};
  }

  if (isNumericalTheme(theme)) {
    writeNumericalTheme(theme, style, scope);
  } else if (!hasExplicitSemanticPalette(theme)) {
    // `{canvas: {}}` — no inline overrides; global CSS (e.g. Sana) cascades through.
  } else if (scope === 'brand') {
    writeBrandScopeSemantic(theme, style);
  } else {
    const filledTheme =
      options?.filledSemanticTheme ?? getTheme(theme as PartialEmotionCanvasTheme);
    writeSemanticTheme(filledTheme.canvas.palette, style, {writeAll: true});
  }

  return {...elemProps, className, style};
}

export const useCanvasThemeToCssVars = (
  /**
   * @deprecated ⚠️ `theme` is deprecated. In previous versions of Canvas Kit, we allowed teams to pass a theme object, this supported [Emotion's theming](https://emotion.sh/docs/theming). Now that we're shifting to a global theming approach based on CSS variables, we advise to no longer using the theme prop. For more information, view our [Theming Docs](https://workday.github.io/canvas-kit/?path=/docs/features-theming-overview--docs#-preferred-approach-v14).
   */
  theme: CanvasProviderTheme | undefined,
  elemProps: React.HTMLAttributes<HTMLElement>,
  themeScope?: CanvasThemingScope
) => {
  const filledTheme = useTheme(
    isNumericalTheme(theme) ? undefined : (theme as PartialEmotionCanvasTheme)
  );
  const resolvedScope = themeScope ?? resolveThemingScope(theme);

  return canvasThemeToCssVars(theme, elemProps, {
    themeScope: resolvedScope,
    filledSemanticTheme:
      !isNumericalTheme(theme) && resolvedScope === 'full' ? filledTheme : undefined,
  });
};

export const CanvasProvider = ({
  children,
  theme,
  themeScope,
  ...props
}: CanvasProviderProps & React.HTMLAttributes<HTMLElement>) => {
  // Add console warning for unnecessary sanaCanvasProviderTheme usage
  React.useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      if (
        theme === sanaCanvasProviderTheme &&
        typeof document !== 'undefined' &&
        document.documentElement.getAttribute('data-theme') === 'sana-canvas'
      ) {
        console.warn(
          'Canvas Kit: You are passing sanaCanvasProviderTheme to CanvasProvider but ' +
            'data-theme="sana-canvas" is already set on <html>. The theme prop is not needed ' +
            'in this case and can be removed. Keep sanaCanvasProviderTheme when you cannot ' +
            'control <html> (embedded apps / microfrontends) so popups still get Sana brand ' +
            'variables. See: ' +
            'https://workday.github.io/canvas-kit/?path=/docs/features-theming-overview--docs'
        );
      }
    }
  }, [theme]);

  // Computed className/style win over consumer props — do not re-spread `props` over them.
  const {className, style, ...elemProps} = useCanvasThemeToCssVars(theme, props, themeScope);
  const cache = getCache();

  // Read parent context to support nested scoped providers
  const parentBrandStyle = React.useContext(CanvasBrandStyleContext);
  const parentThemeAttribute = React.useContext(CanvasThemeAttributeContext);

  // `data-theme` on this provider wins; otherwise inherit from a parent provider so nested
  // providers keep forwarding the outer theme attribute to popups.
  const themeAttribute =
    (props as React.HTMLAttributes<HTMLElement> & {'data-theme'?: string})['data-theme'] ??
    parentThemeAttribute;

  // Popup forwarding only needs CSS custom properties (not consumer layout styles).
  const mergedBrandStyle = React.useMemo(() => {
    const merged: React.CSSProperties = {};
    for (const [key, value] of Object.entries({...parentBrandStyle, ...style})) {
      if (key.startsWith('--') && typeof value === 'string') {
        // @ts-ignore - CSS custom property key
        merged[key] = value;
      }
    }
    return merged;
  }, [parentBrandStyle, style]);

  const emotionTheme = theme
    ? isNumericalTheme(theme)
      ? ({canvas: defaultCanvasTheme} as Theme)
      : (theme as Theme)
    : undefined;
  const content = (
    <div
      dir={
        isNumericalTheme(theme)
          ? theme.direction || defaultCanvasTheme.direction
          : theme?.canvas?.direction || defaultCanvasTheme.direction
      }
      className={className}
      {...(elemProps as React.HTMLAttributes<HTMLDivElement>)}
      style={style}
    >
      {children}
    </div>
  );

  const wrappedContent = (
    <CanvasThemeAttributeContext.Provider value={themeAttribute}>
      <CanvasBrandStyleContext.Provider value={mergedBrandStyle}>
        {content}
      </CanvasBrandStyleContext.Provider>
    </CanvasThemeAttributeContext.Provider>
  );

  return (
    <CacheProvider value={cache}>
      {emotionTheme ? (
        <ThemeProvider theme={emotionTheme}>{wrappedContent}</ThemeProvider>
      ) : (
        wrappedContent
      )}
    </CacheProvider>
  );
};
