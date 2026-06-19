const DarkMode = {
  init() {
    if (localStorage.getItem('darkMode') === 'true') {
      document.documentElement.classList.add('dark');
    }
    this.updateIcon();
  },
  toggle() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('darkMode', document.documentElement.classList.contains('dark'));
    this.updateIcon();
  },
  updateIcon() {
    const isDark = document.documentElement.classList.contains('dark');
    document.querySelectorAll('.dark-icon').forEach(el => el.textContent = isDark ? '☀️' : '🌙');
  }
};
