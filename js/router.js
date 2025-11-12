const routes = [
  { path: '/', component: Home },
  { path: '/search', component: Search },
  { path: '/notif', component: Notif },
  { path: '/profile', component: Profile }
];

const router = new VueRouter({
  routes,
  mode: 'hash' // bisa ganti ke 'history' kalau pakai server-side route
});
