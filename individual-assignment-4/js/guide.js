(function () {
    const searchBox = document.getElementById("search-box");
    const genreFilter = document.getElementById("genre-filter");
    const rows = document.querySelectorAll("#flower-table tbody tr");
    const noResults = document.getElementById("no-results");

    const modal = document.getElementById("flower-modal");
    const modalImg = document.getElementById("modal-img");
    const modalName = document.getElementById("modal-name");
    const modalWords = document.getElementById("modal-words");
    const modalGenre = document.getElementById("modal-genre");
    const modalDesc = document.getElementById("modal-desc");
    const closeBtn = document.getElementById("modal-close");

    let lastRow = null;

    console.log("guide.js loaded:", rows.length, "rows");

    rows.forEach((row) => {
        const meaningCell = row.children[2];
        meaningCell.textContent = "";

        const words = document.createElement("strong");
        words.textContent = row.dataset.words;

        const sentence = document.createElement("span");
        sentence.className = "meaning-sentence";
        sentence.textContent = row.dataset.desc;

        meaningCell.appendChild(words);
        meaningCell.appendChild(sentence);
    });

    function filterRows() {
        const term = searchBox.value.trim().toLowerCase();
        const genre = genreFilter.value;
        let shown = 0;

        rows.forEach((row) => {
            const matchesText = row.textContent.toLowerCase().includes(term);
            const matchesGenre = genre === "all" || row.dataset.genre === genre;
            const visible = matchesText && matchesGenre;
            row.classList.toggle("hidden-row", !visible);
            if (visible) {
                shown++;
            }
        });

        noResults.hidden = shown !== 0;
    }

    function openModal(row) {
        lastRow = row;
        modalImg.src = row.dataset.img;
        modalImg.alt = row.dataset.name;
        modalName.textContent = row.dataset.name;
        modalWords.textContent = row.dataset.words;
        modalGenre.textContent = "Genre: " + row.dataset.genre;
        modalDesc.textContent = row.dataset.desc;

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeBtn.focus();
    }

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        if (lastRow) {
            lastRow.focus();
        }
    }

    searchBox.addEventListener("input", filterRows);
    genreFilter.addEventListener("change", filterRows);

    rows.forEach((row) => {
        row.addEventListener("click", () => openModal(row));
        row.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                openModal(row);
            }
        });
    });

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });
})();