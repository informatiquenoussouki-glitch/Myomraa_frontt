import { createRouter, createWebHistory } from "vue-router";

// Layouts
import PublicLayout from "../layouts/PublicLayout.vue";
import AdminLayout from "../layouts/AdminLayout.vue";

// Pages publiques
import Home from "../pages/Home.vue";
import Register from "../pages/Register.vue";
import Login from "../pages/Login.vue";
import ForgotPassword from "../pages/ForgotPassword.vue";
import ResetPassword from "../pages/ResetPassword.vue";
import Contact from "../pages/Contact.vue";
import About from "../pages/About.vue"; // 👈 nouvelle importation ici



// Pages admin
import Dashboard from "../pages/Dashboard.vue";
import Clients from "../pages/Clients.vue";



const routes = [
  { path: "/register",
   name: "Register",
   component: Register, },


      { path: "/login",
       name: "Login",
       component: Login },


      { path: "/forgot-password",
     name: "ForgotPassword",
   component: ForgotPassword },


    { path: "/reset-password/:token",
   name: "ResetPassword",
  component: ResetPassword, props: true },


  // 🏠 Pages publiques (avec Header + Footer)
  {
    path: "/",
    component: PublicLayout,
    children: [
      { path: "", name: "Home", component: Home },
      { path: "contact", name: "Contact", component: Contact },
      { path: "about", name: "About", component: About }, // ✅ ajout de la page About
    ],
  },

  // 🔐 Zone admin (avec son propre header/sidebar)
  {
    path: "/admin",
    component: AdminLayout,
    children: [
      { path: "dashboard", name: "AdminDashboard", component: Dashboard },
      { path: "clients", name: "AdminClients", component: Clients },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});



export default router;
