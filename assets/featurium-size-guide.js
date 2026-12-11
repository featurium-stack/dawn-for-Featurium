if (!customElements.get('featurium-size-guide')) {
  customElements.define(
    'featurium-size-guide',
    class FeaturiumSizeGuide extends HTMLElement {
      connectedCallback() {
        this.opener = this.querySelector('[aria-controls]');
        this.dialog = this.querySelector('dialog');
        this.closeButton = this.querySelector('[data-guide-close]');
        this.opener.addEventListener('click', this.openGuide);
        this.closeButton.addEventListener('click', this.closeGuide);
        this.dialog.addEventListener('close', this.restoreFocus);
      }

      disconnectedCallback() {
        this.opener.removeEventListener('click', this.openGuide);
        this.closeButton.removeEventListener('click', this.closeGuide);
        this.dialog.removeEventListener('close', this.restoreFocus);
      }

      openGuide = () => this.dialog.showModal();
      closeGuide = () => this.dialog.close();
      restoreFocus = () => this.opener.focus();
    }
  );
}
