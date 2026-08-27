// ============================================================
// WELLZY — Modular Logo Component
// Powered by official LOGO.png
// ============================================================

const WellzyLogo = {
  /**
   * Render the Wellzy logo using LOGO.png
   * @param {'full'|'icon'|'text'} variant - Logo variant
   * @param {'sm'|'md'|'lg'|'xl'|'hero'} size - Size preset
   * @returns {string} HTML string
   */
  render(variant = 'full', size = 'md') {
    const sizes = {
      sm: { height: 32, iconSize: 28 },
      md: { height: 42, iconSize: 36 },
      lg: { height: 54, iconSize: 44 },
      xl: { height: 68, iconSize: 56 },
      hero: { height: 90, iconSize: 72 }
    };

    const s = sizes[size] || sizes.md;

    if (variant === 'icon') {
      return `
        <div class="wellzy-logo wellzy-logo-icon" style="display:inline-flex;align-items:center;justify-content:center;">
          <img src="LOGO.png" alt="Wellzy Icon" style="height:${s.iconSize}px;max-width:${s.iconSize}px;object-fit:contain;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.1));" />
        </div>`;
    }

    if (variant === 'text') {
      return `
        <div class="wellzy-logo wellzy-logo-text" style="display:inline-flex;align-items:center;">
          <img src="LOGO.png" alt="Wellzy" style="height:${s.height}px;object-fit:contain;" />
        </div>`;
    }

    // Full variant
    return `
      <div class="wellzy-logo wellzy-logo-full" style="display:inline-flex;align-items:center;">
        <img src="LOGO.png" alt="Wellzy Logo" style="height:${s.height}px;object-fit:contain;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.1));" />
      </div>`;
  },

  /**
   * Render a white/light version for dark backgrounds
   */
  renderLight(variant = 'full', size = 'md') {
    return this.render(variant, size);
  }
};

// Export for module & browser global use
if (typeof module !== 'undefined') module.exports = WellzyLogo;
window.WellzyLogo = WellzyLogo;

