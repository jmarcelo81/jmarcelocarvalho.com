function toggleArticle(articleId) {
    var article = document.getElementById(articleId);
    article.classList.toggle('show');
}

document.querySelectorAll('[data-article]').forEach((el) => {
    el.addEventListener('click', () => toggleArticle(el.dataset.article));
});
