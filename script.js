const searchInput = document.getElementById('bookSearch');
const books = document.querySelectorAll('.Books');

if (searchInput) {
  searchInput.addEventListener('keyup', function () {
    const query = this.value.toLowerCase();

    books.forEach(book => {
      const title = book.querySelector('.book-title').textContent.toLowerCase();
      book.style.display = title.includes(query) ? 'block' : 'none';
    });
  });
}
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you! Your message has been submitted.');
});
