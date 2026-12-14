// KR1: JavaScript is only used to open the native product information dialog.
const infoDialog = document.querySelector('#info-dialog');
if (infoDialog) {
  document.querySelectorAll('[data-dialog-open]').forEach((button) => {
    button.addEventListener('click', () => infoDialog.showModal());
  });
}
// Closing via method="dialog" and Escape is native HTML behavior.
