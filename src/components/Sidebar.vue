<template>
  <aside :class="['sidebar', { open: isOpen }]">
    <div class="sidebar-header">
      <h2 class="logo">{{ adminNom }} {{ adminPrenom }}</h2>
      <button class="close-btn" @click="$emit('toggle')" aria-label="Fermer">✕</button>
    </div>

    <nav class="menu">
      <router-link to="/admin/dashboard" class="menu-item" active-class="active">🏠 Dashboard</router-link>
      <router-link to="/admin/pack_omras" class="menu-item" active-class="active">🕋 Pack Omra</router-link>
      <router-link to="/admin/hotels" class="menu-item" active-class="active">🏨 Hôtels</router-link>
      <router-link to="/admin/reservation" class="menu-item" active-class="active">📅 Réservations</router-link>
      <router-link to="/admin/clients" class="menu-item" active-class="active">👥 Clients</router-link>
    </nav>
  </aside>
</template>

<script>
export default {
  props: { isOpen: { type: Boolean, default: false } },
  data(){ return { adminNom:"", adminPrenom:"" }; },
  mounted(){
    const u = localStorage.getItem("user");
    if(u){ const p = JSON.parse(u); this.adminNom = p.nom || ""; this.adminPrenom = p.prenom || ""; }
  }
}
</script>

<style scoped>
/* Desktop identique */
.sidebar{
  position:fixed; top:0; left:0; width:230px; height:100vh;
  background: #dce2f8;
    font-weight: 600;

  color:#fff; display:flex; flex-direction:column; padding:20px;
  transition: transform .3s ease; z-index:1100; /* au-dessus du header */
}
.sidebar-header{ display:flex; justify-content:space-between; align-items:center; margin-bottom:25px; }
.logo{
  font-size:18px; font-weight:bold; background:rgba(255,255,255,.2);
  padding:8px 10px; border-radius:6px; text-align:center; flex:1;
}
.close-btn{ display:none; background:transparent; border:0; color:#fff; font-size:20px; cursor:pointer; }

.menu{ display:flex; flex-direction:column; gap:10px; }
.menu-item{
  color:#1e3a8a; text-decoration:none; padding:12px 10px; border-radius:6px; font-weight:500;
  transition: background .2s, transform .2s;  font-weight: 700; /* ⬅️ augmente la graisse du texte (gras) */

}
.menu-item:hover, .menu-item.active{ background:rgba(255,255,255,.25); transform: translateX(4px); }

/* Mobile/tablette: cachée par défaut, slide-in quand .open */
@media (max-width: 991px){
  .sidebar{ transform: translateX(-100%); box-shadow: 2px 0 10px rgba(0,0,0,.3); }
  .sidebar.open{ transform: translateX(0); }
  .close-btn{ display:block; }
}
</style>
