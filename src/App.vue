<template>
  <div id="app">
    <router-view />
  </div>
</template>

<style>
html, body, #app {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
  background: #f3f4f6;
  font-family: "Poppins", sans-serif;
}

/* ✅ Supprime tout centrage ou display:flex venant du parent */
#app {
  display: block !important;
}

/* ✅ Enlève tout scroll horizontal potentiel */
body {
  overflow-x: hidden;
}
</style>
