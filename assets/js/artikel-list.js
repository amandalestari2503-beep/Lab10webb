const keywordInput = document.getElementById('keyword');
const listContainer = document.getElementById('article-list');
const paginationContainer = document.getElementById('pagination');
const statusElement = document.getElementById('status');
let currentPage = 1;
let debounceTimer = null;

async function loadArticles(page = 1) {
  currentPage = page;
  const params = new URLSearchParams({ q: keywordInput.value.trim(), page: String(currentPage) });
  statusElement.textContent = 'Memuat data...';
  try {
    const response = await fetch(`/lab10_php_oop/api/artikel-list.php?${params}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    if (!result.success) throw new Error(result.message || 'Permintaan gagal');
    renderArticles(result.data);
    renderPagination(result.pagination);
    statusElement.textContent = `${result.pagination.total} data ditemukan.`;
  } catch (error) {
    listContainer.textContent = 'Data gagal dimuat.';
    paginationContainer.replaceChildren();
    statusElement.textContent = 'Terjadi kesalahan saat mengambil data.';
    console.error(error);
  }
}

function renderArticles(items) {
  listContainer.replaceChildren();
  if (items.length === 0) {
    listContainer.textContent = 'Data tidak ditemukan.';
    return;
  }
  items.forEach((item) => {
    const article = document.createElement('article');
    const title = document.createElement('h3');
    const excerpt = document.createElement('p');
    title.textContent = item.judul;
    excerpt.textContent = item.isi;

    const edit = document.createElement('a');
    edit.href = `/lab10_php_oop/artikel/ubah?id=${item.id}`;
    edit.textContent = 'Ubah';

    const form = document.createElement('form');
    form.action = '/lab10_php_oop/artikel/hapus';
    form.method = 'POST';
    form.addEventListener('submit', (e) => {
      if (!confirm('Yakin hapus?')) e.preventDefault();
    });

    const idInput = document.createElement('input');
    idInput.type = 'hidden';
    idInput.name = 'id';
    idInput.value = item.id;

    const hapus = document.createElement('button');
    hapus.type = 'submit';
    hapus.textContent = 'Hapus';

    form.append(idInput, hapus);
    article.append(title, excerpt, edit, form);
    listContainer.append(article);
  });
}

function renderPagination(info) {
  paginationContainer.replaceChildren();
  if (info.total_pages <= 1) return;

  const prev = document.createElement('button');
  prev.textContent = 'Sebelumnya';
  prev.disabled = info.current_page <= 1;
  prev.addEventListener('click', () => loadArticles(info.current_page - 1));

  const label = document.createElement('span');
  label.textContent = ` Halaman ${info.current_page} dari ${info.total_pages} `;

  const next = document.createElement('button');
  next.textContent = 'Berikutnya';
  next.disabled = info.current_page >= info.total_pages;
  next.addEventListener('click', () => loadArticles(info.current_page + 1));

  paginationContainer.append(prev, label, next);
}

keywordInput.addEventListener('input', () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => loadArticles(1), 350);
});

loadArticles(1);