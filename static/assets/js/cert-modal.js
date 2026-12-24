const certModal = document.getElementById('certModal');

document.querySelector('.btn-certs').addEventListener('click', () => {
    certModal.classList.add('active');
});

document.querySelector('.cert-modal-close').addEventListener('click', () => {
    certModal.classList.remove('active');
});

certModal.addEventListener('click', (e) => {
    if (e.target === certModal) certModal.classList.remove('active');
});
