const feedbackForm = document.getElementById("feedbackForm");
const successModal = document.getElementById("successModal");
const formError = document.getElementById("formError");
const sendButton = document.getElementById("sendFeedback");
const closeSuccess = document.getElementById("closeSuccess");

feedbackForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  formError.hidden = true;
  formError.textContent = "";
  if (!feedbackForm.reportValidity()) return;

  sendButton.disabled = true;
  sendButton.textContent = "Mengirim...";
  const data = Object.fromEntries(new FormData(feedbackForm).entries());
  data._subject = "Masukan baru untuk website Peluangin";
  data._template = "table";
  data._url = window.location.href;
  if (data.email) data._replyto = data.email;

  try {
    const response = await fetch("https://formsubmit.co/ajax/naila.novita@student.upi.edu", {
      method: "POST",
      headers: {"Content-Type": "application/json", "Accept": "application/json"},
      body: JSON.stringify(data)
    });

    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("Layanan email memberikan jawaban yang tidak dapat dibaca. Coba lagi beberapa saat.");
    }

    // FormSubmit may return HTTP 200 for a rejected submission.
    if (!response.ok || (result.success !== true && result.success !== "true")) {
      const message = result.message || "Layanan formulir menolak pengiriman.";
      if (/activat/i.test(message)) {
        throw new Error("Email pengelola belum diaktivasi oleh FormSubmit. Buka inbox naila.novita@student.upi.edu, cari email aktivasi dari FormSubmit, lalu klik Activate Form. Periksa juga folder Spam.");
      }
      if (/web server/i.test(message) || /referer/i.test(message)) {
        throw new Error("Halaman harus dibuka melalui Live Server, bukan dengan membuka file HTML secara langsung.");
      }
      throw new Error(message);
    }

    feedbackForm.reset();
    successModal.classList.add("show");
    successModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeSuccess.focus();
  } catch (error) {
    formError.textContent = error.message || "Pengiriman gagal. Periksa koneksi internet dan coba lagi.";
    formError.hidden = false;
  } finally {
    sendButton.disabled = false;
    sendButton.textContent = "Kirim Masukan";
  }
});

function hideSuccessModal() {
  successModal.classList.remove("show");
  successModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  sendButton.focus();
}
closeSuccess.addEventListener("click", hideSuccessModal);
successModal.addEventListener("click", event => {
  if (event.target === successModal) hideSuccessModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && successModal.classList.contains("show")) hideSuccessModal();
});
