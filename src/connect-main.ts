import "./connect.css";

// The page is prerendered. Only the clipboard action needs client JavaScript.
const copyButton = document.querySelector<HTMLButtonElement>("#connect-copy-email");
const emailLink = document.querySelector<HTMLAnchorElement>("#connect-email");
const copyMessage = document.querySelector<HTMLElement>("#connect-copy-message");

if (copyButton && emailLink && copyMessage) {
  const button = copyButton;
  const email = emailLink;
  const message = copyMessage;
  let resetTimer: number | undefined;
  let copying = false;
  button.disabled = false;

  button.addEventListener("click", async () => {
    if (copying) {
      return;
    }

    copying = true;
    window.clearTimeout(resetTimer);

    try {
      await navigator.clipboard.writeText(email.textContent?.trim() ?? "");
      button.dataset.copied = "true";
      button.setAttribute("aria-label", "Email copied. Copy again");
      message.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(email);
      selection?.removeAllRanges();
      selection?.addRange(range);
      delete button.dataset.copied;
      message.textContent = "Email selected. Use your device’s Copy command.";
    } finally {
      copying = false;
      resetTimer = window.setTimeout(() => {
        delete button.dataset.copied;
        button.setAttribute("aria-label", "Copy email address");
        message.textContent = "";
      }, 3000);
    }
  });
}
