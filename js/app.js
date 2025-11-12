new Vue({
  el: '#app',
  router,
  computed: {
    currentPageTitle() {
      switch (this.$route.path) {
        case '/': return 'Beranda';
        case '/search': return 'Pencarian';
        case '/notif': return 'Notifikasi';
        case '/profile': return 'Profil';
        default: return 'Aplikasi';
      }
    },
    indicatorStyle() {
      const order = ['/', '/search', '/notif', '/profile'];
      const index = order.indexOf(this.$route.path);
      return { transform: `translateX(${index * 100}%)` };
    }
  },
  methods: {
   
    isActive(path) {
      return this.$route.path === path;
    }
  }
});
