<template>
  <div class="home-page">
    <section class="hero-section">
     <!-- <img src="@/assets/tractor-event.jpg" alt="Fête du Tracteur" class="hero-image" /> -->
      <div class="hero-text">
        <h1>La Fête du Tracteur </h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer gravida non neque vel laoreet. Aenean velit elit, consectetur ac quam a, condimentum accumsan lorem. Nunc in erat non erat vestibulum tempor id pulvinar ex. Aenean mi sem, gravida vitae dignissim vitae, auctor vitae dui. Fusce quis accumsan nisl, quis vulputate turpis. Cras eget fermentum leo, sit amet eleifend est. Nullam non lectus vitae massa semper efficitur.         </p>
      </div>
    </section>

    <section class="event-description">
      <h2>À propos de l'événement</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer gravida non neque vel laoreet. Aenean velit elit, consectetur ac quam a, condimentum accumsan lorem. Nunc in erat non erat vestibulum tempor id pulvinar ex. Aenean mi sem, gravida vitae dignissim vitae, auctor vitae dui. Fusce quis accumsan nisl, quis vulputate turpis. Cras eget fermentum leo, sit amet eleifend est. Nullam non lectus vitae massa semper efficitur.       </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer gravida non neque vel laoreet. Aenean velit elit, consectetur ac quam a, condimentum accumsan lorem. Nunc in erat non erat vestibulum tempor id pulvinar ex. Aenean mi sem, gravida vitae dignissim vitae, auctor vitae dui. Fusce quis accumsan nisl, quis vulputate turpis. Cras eget fermentum leo, sit amet eleifend est. Nullam non lectus vitae massa semper efficitur.       </p>
    </section>

    <!-- Section pour afficher plusieurs photos -->
    <section class="photo-gallery">
      <h2>Galerie Photo</h2>
      <div class="photo-box">
       <!-- <img src="@/assets/tractor1.jpg" alt="Photo 1" class="photo-item" />
        <img src="@/assets/tractor2.jpg" alt="Photo 2" class="photo-item" />
        <img src="@/assets/tractor3.jpg" alt="Photo 3" class="photo-item" /> -->
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "HomePage"
};
</script>

<style scoped>
/* Styles pour la page d'accueil */

/* Section de la bannière principale */
.hero-section {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f0f0f0;
  padding: 20px;
  margin-bottom: 30px;
  border-radius: 8px;
}

.hero-image {
  width: 100%;
  max-width: 700px;
  border-radius: 8px;
  margin-right: 20px;
}

.hero-text {
  max-width: 600px;
}

.hero-text h1 {
  font-size: 2.5em;
  margin-bottom: 20px;
}

.hero-text p {
  font-size: 1.1em;
  line-height: 1.6;
}

/* Section de description de l'événement */
.event-description {
  text-align: center;
  margin: 30px 0;
}

.event-description h2 {
  font-size: 2em;
  margin-bottom: 20px;
}

.event-description p {
  font-size: 1.2em;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
}

/* Section de la galerie photo */
.photo-gallery {
  text-align: center;
  margin-top: 50px;
}

.photo-gallery h2 {
  font-size: 2em;
  margin-bottom: 20px;
}

.photo-box {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.photo-item {
  width: 200px;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.photo-item:hover {
  transform: scale(1.05);
  transition: transform 0.3s;
}
</style>
