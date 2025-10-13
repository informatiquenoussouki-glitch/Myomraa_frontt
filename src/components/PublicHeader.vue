<template>
  <header :class="['public-header', { scrolled }]">
    <nav class="nav-bar">
      <!-- 🔹 Zone gauche -->
      <div class="left-section">
        <div class="logo-section">
          <img src="/logo.jpg" alt="Logo" class="logo-img" />
          <span class="logo-text">
            MonSite<span class="highlight">Omra</span>
          </span>
        </div>

        <div class="menu-left">
          <router-link to="/">
            <i class="fas fa-home menu-icon"></i> Accueil
          </router-link>
          <router-link to="/omra">
            <i class="fas fa-kaaba menu-icon"></i> Omra
          </router-link>
          <router-link to="/omra-ramadan">
            <i class="fas fa-moon menu-icon"></i> Omra Ramadan
          </router-link>
        </div>
      </div>

      <!-- 🔸 Zone droite -->
      <div class="menu-right">
        <router-link to="/about">
          <i class="fas fa-users menu-icon"></i> À propos
        </router-link>
        <router-link to="/contact">
          <i class="fas fa-phone menu-icon"></i> Contact
        </router-link>

        <!-- 👤 Mon Compte -->
        <div class="account-menu" @mouseleave="showDropdown = false">
          <button class="account-btn" @click="toggleAccountMenu">
            <i class="fas fa-user-circle menu-icon"></i>
            <span v-if="!isLoggedIn">Mon compte</span>
            <span v-else>{{ userName   || "Mon compte" }}</span>
            <i
              v-if="isLoggedIn"
              class="fas fa-chevron-down small-arrow"
              :class="{ open: showDropdown }"
            ></i>
          </button>

          <!-- Liste déroulante -->
          <div v-if="isLoggedIn && showDropdown" class="dropdown">
            <a href="#" @click.prevent="logout">🚪 Déconnexion</a>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter, onBeforeRouteUpdate } from "vue-router";

export default {
  name: "PublicHeader",
  setup() {
    const scrolled = ref(false);
    const isLoggedIn = ref(false);
    const userName = ref("");
    const showDropdown = ref(false);
    const router = useRouter();

    /** 🧭 Changement de style au scroll */
    const handleScroll = () => {
      scrolled.value = window.scrollY > 30;
    };

    /** 🔐 Vérifie la connexion */
    const checkLogin = () => {
      const token = localStorage.getItem("auth_token");
      const user = localStorage.getItem("user_name");
      isLoggedIn.value = !!token;
      userName.value = user || "";
    };

    /** 👤 Gère le menu du compte */
    const toggleAccountMenu = () => {
      if (!isLoggedIn.value) {
        router.push("/login");
      } else {
        showDropdown.value = !showDropdown.value;
      }
    };

    /** 🚪 Déconnexion */
    const logout = () => {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("user_name");
      localStorage.removeItem("user_role");
      isLoggedIn.value = false;
      showDropdown.value = false;
      router.push("/login");
    };

    /** ⚙️ Initialisation */
    onMounted(() => {
      checkLogin();
      window.addEventListener("scroll", handleScroll);
    });

    /** 🔄 Vérifie à chaque changement de page */
    onBeforeRouteUpdate(() => {
      checkLogin();
    });

    /** 🧹 Nettoyage */
    onBeforeUnmount(() => {
      window.removeEventListener("scroll", handleScroll);
    });

    return {
      scrolled,
      isLoggedIn,
      userName,
      showDropdown,
      toggleAccountMenu,
      logout,
    };
  },
};
</script>



<style scoped>
.public-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 18px 60px;
  display: flex;
  justify-content: center;
  background: #f9fafa;
  transition: all 0.3s ease;
  z-index: 9999;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
}

.public-header.scrolled {
  background: #fff;
  color: #0f5132;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.1);
}

.nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1400px;
}

.left-section {
  display: flex;
  align-items: center;
  gap: 50px;
  margin-left: -80px;
}

/* === LOGO === */
.logo-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-img {
  height: 42px;
  width: 42px;
  border-radius: 50%;
  border: 2px solid #a5d6a7;
  background: white;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  color: rgb(102, 101, 101);
}

.highlight {
  color: rgb(102, 101, 101);
}

/* === MENUS === */
.menu-left,
.menu-right {
  display: flex;
  align-items: center;
  gap: 30px;
}

.menu-left a,
.menu-right a {
  color: rgb(78, 77, 77);
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
  transition: color 0.3s ease;
}

/* === ICONES === */
.menu-icon {
color: #c9a227;
  font-size: 15px;
  transition: transform 0.3s ease, color 0.3s ease;
}




.menu-left a:hover .menu-icon,
.menu-right a:hover .menu-icon {
  transform: scale(1.15);
}

/* === Mon Compte === */
.account-menu {
  position: relative;
}

.account-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 500;
  font-size: 16px;
  color: rgb(78, 77, 77);
  display: flex;
  align-items: center;
  gap: 6px;
}

.small-arrow {
  font-size: 12px;
  transition: transform 0.3s ease;
}

.small-arrow.open {
  transform: rotate(180deg);
}

/* === Dropdown === */
.dropdown {
  position: absolute;
  right: 0;
  top: 110%;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  width: 160px;
  padding: 8px 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
}

.dropdown a,
.dropdown router-link {
  text-decoration: none;
  color: #333;
  padding: 10px 15px;
  font-size: 14px;
  transition: background 0.2s ease;
}

.dropdown a:hover,
.dropdown router-link:hover {
  background: #f3f4f6;
  color: #0f5132;
}

/* === Responsive === */
@media (max-width: 900px) {
  .nav-bar {
    flex-direction: column;
    gap: 15px;
  }

  .left-section {
    flex-direction: column;
    gap: 12px;
    margin-left: 0;
  }

  .menu-left,
  .menu-right {
    gap: 20px;
  }

  .logo-text {
    font-size: 20px;
  }
}




.left-section {
  display: flex;
  align-items: center;
  gap: 35px;
}

.menu-left {
  display: flex;
  gap: 25px;
}

.menu-right {
  display: flex;
  align-items: center;
  gap: 25px;
}

.menu-icon {
  margin-right: 6px;
}

.account-menu {
  position: relative;
}

.account-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: inherit;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 15px;
}



.small-arrow {
  transition: transform 0.3s ease;
}

.small-arrow.open {
  transform: rotate(180deg);
}

/* Dropdown */
.dropdown {
  position: absolute;
  right: 0;
  top: 120%;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  min-width: 160px;
  z-index: 999;
}

.dropdown a {
  padding: 10px 12px;
  color: #333;
  text-decoration: none;
  font-size: 14px;
}

.dropdown a:hover {
  background: #f5f5f5;
}

</style>
