<template>
  <div class="home">
    <PublicHeader />
    <section class="hero">
      <h1>Bienvenue sur MonSiteOmra</h1>
      <p>Explorez nos offres et vivez une expérience spirituelle unique.</p>
      
    </section>
  </div>
</template>

<script>
import PublicHeader from "../components/publicheader.vue";
export default { components: { PublicHeader } };



</script>

<style scoped>
.hero {
  padding-top: 150px; /* espace exact pour le header */
  text-align: center;
  background: #f3f4f6;
  min-height: 100vh;
}
</style>
