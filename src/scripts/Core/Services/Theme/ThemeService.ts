import EnvReader from "@/scripts/Core/System/EnvReader";

/**
 * @description Optional visual themes.
 *              The theme is chosen with the `VITE_THEME` env variable. When it is empty the original look is kept,
 *              so the theme layer never changes behaviour, only styling.
 *
 *              - `ha-glass`: dark, glassy look matching the Home Assistant dashboard
 *                            (styles: `src/assets/scss/theme/ha-glass.scss`)
 */
export default class ThemeService {

    public static readonly THEME_HA_GLASS = "ha-glass";

    /**
     * @description css class put on the `<html>` element, all theme styles are scoped under it
     */
    public static readonly HTML_CLASS_PREFIX = "theme-";

    /**
     * @description theme colours shared with javascript based libraries (charts etc.)
     */
    public static readonly HA_GLASS_COLORS = {
        text      : "#e6edf5",
        textMuted : "#94a3b8",
        gridLine  : "rgba(255, 255, 255, 0.08)",
        accent    : "#7dd3fc",
    };

    public static getActiveTheme(): string {
        return EnvReader.getTheme();
    }

    public static isHaGlass(): boolean {
        return ThemeService.getActiveTheme() === ThemeService.THEME_HA_GLASS;
    }

    /**
     * @description marks the document with the active theme, must be called before mounting the app
     */
    public static applyToDocument(): void {
        let theme = ThemeService.getActiveTheme();
        if (!theme) {
            return;
        }

        document.documentElement.classList.add(ThemeService.HTML_CLASS_PREFIX + theme);
        if (ThemeService.isHaGlass()) {
            document.documentElement.style.colorScheme = "dark";
        }
    }

    /**
     * @description font family to use in places where it must be set from code (charts)
     */
    public static getFontFamily(fallback: string): string {
        return ThemeService.isHaGlass() ? "Inter" : fallback;
    }
}
