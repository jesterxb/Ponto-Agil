document.addEventListener("DOMContentLoaded", () => {
    // ELEMENTOS INTERATIVOS
    const gearBtn = document.getElementById("gearBtn");
    const settingsMenu = document.getElementById("settingsMenu");
    const darkModeToggle = document.getElementById("darkModeToggle");
    const animToggle = document.getElementById("animToggle"); // Captura o switch de animações
    const body = document.body;

    const notiBtn = document.getElementById("notiBtn");
    const notificationsMenu = document.getElementById("notificationsMenu");
    const notiBadge = document.getElementById("notiBadge");
    const clearAllNoti = document.getElementById("clearAllNoti");
    const notiItems = document.querySelectorAll(".noti-item");

    const openModalBtn = document.getElementById("openModalBtn");
    const medicalModal = document.getElementById("medicalModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const cancelModalBtn = document.getElementById("cancelModalBtn");
    const submitModalBtn = document.getElementById("submitModalBtn");

    // GERENCIAMENTO DE NOTIFICAÇÕES
    let readNotifications = JSON.parse(localStorage.getItem("readNotifications")) || [];

    function updateNotificationBadge() {
        let currentUnread = 0;
        notiItems.forEach(item => {
            const notiId = item.getAttribute("data-id");
            if (readNotifications.includes(notiId)) {
                item.classList.remove("unread");
            } else {
                currentUnread++;
            }
        });
        if (currentUnread > 0) {
            notiBadge.textContent = currentUnread;
            notiBadge.classList.remove("hide");
        } else {
            notiBadge.classList.add("hide");
        }
    }
    updateNotificationBadge();

    // TOOGLE DE MENUS (ENGRENAGEM E SININHO)
    notiBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        notificationsMenu.classList.toggle("active");
        settingsMenu.classList.remove("active");
    });

    gearBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        settingsMenu.classList.toggle("active");
        notificationsMenu.classList.remove("active");
    });

    // SISTEMA DE HISTÓRICO DO TEMA ESCURO
    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        darkModeToggle.checked = true;
    }
    darkModeToggle.addEventListener("change", () => {
        if (darkModeToggle.checked) {
            body.classList.add("dark-mode");
            localStorage.setItem("theme", "dark");
        } else {
            body.classList.remove("dark-mode");
            localStorage.setItem("theme", "light");
        }
    });

    // SISTEMA DE REMOVER ANIMAÇÕES (REATIVADO COM SUCESSO)
    if (localStorage.getItem("animations") === "disabled") {
        body.classList.add("no-animations");
        animToggle.checked = true;
    }
    animToggle.addEventListener("change", () => {
        if (animToggle.checked) {
            body.classList.add("no-animations");
            localStorage.setItem("animations", "disabled");
        } else {
            body.classList.remove("no-animations");
            localStorage.setItem("animations", "enabled");
        }
    });

    // JANELA DO POP-UP (MODAL)
    if (openModalBtn) {
        openModalBtn.addEventListener("click", () => {
            medicalModal.classList.add("active");
        });
    }
    const hideModal = () => medicalModal.classList.remove("active");
    closeModalBtn.addEventListener("click", hideModal);
    cancelModalBtn.addEventListener("click", hideModal);

    submitModalBtn.addEventListener("click", () => {
        const dateInput = document.getElementById("modalDate").value;
        const fileInput = document.getElementById("modalFile").files[0];
        if (!dateInput || !fileInput) {
            alert("Por favor, selecione a data e anexe seu documento.");
            return;
        }
        alert("Justificativa enviada com sucesso para a coordenação!");
        hideModal();
    });

    // CLICAR FORA FECHA OS DROPDOWNS
    document.addEventListener("click", (e) => {
        if (!settingsMenu.contains(e.target) && e.target !== gearBtn) settingsMenu.classList.remove("active");
        if (!notificationsMenu.contains(e.target) && e.target !== notiBtn) notificationsMenu.classList.remove("active");
        if (e.target === medicalModal) hideModal();
    });
});