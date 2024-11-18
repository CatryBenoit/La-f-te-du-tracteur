<template>
  <div class="home-page">
    <section class="hero-section">
      <!-- <img src="@/assets/tractor-event.jpg" alt="Fête du Tracteur" class="hero-image" /> -->
      <div class="hero-text">
        <h1>La Fête du Tracteur </h1>
        <p>
          Bienvenue à La Fête du Tracteur, une célébration unique en son genre dédiée au monde agricole et à la
          convivialité villageoise!
        </p>
      </div>
    </section>

    <section class="event-description">
      <h2>À propos de l'événement</h2>
      <img src="../assets/image_presentation.jpg" style="width: 35%">
      <h3>Une journée inoubliable</h3>
      <p>
        <strong>Plongez dans l’univers rural à travers :</strong><br>
        <ul>
          <li><strong>Un défilé de tracteurs anciens</strong>, témoins d’une riche histoire.</li>
          <li><strong>Une course de tracteurs à pédales</strong>, pour les plus jeunes.</li>
          <li><strong>Une ambiance festive,</strong> rythmée par des animations, de la musique et de la bonne humeur.
          </li>
        </ul>
      </p>
      <img src="../assets/course_tracteur_pedales.png" style="width: 35%; margin-right: 10px">
      <img src="../assets/course_tracteur_pedales_2.png" style="width: 35%">
      <p>
        Cet événement se déroulera à <strong>La Sommette</strong>, charmant village de 245 habitants.
        Avec près de <strong>3000 visiteurs attendus</strong>, la rue principale se transforme pour accueillir cet
        événement marquant.
      </p>
      <img src="../assets/la_sommette.jpg" style="width: 30%">
      <h3>Pourquoi participer ?</h3>
      <p>
        <ul>
          <li><strong>Originalité :</strong> Une fête atypique qui sort de l’ordinaire.</li>
          <li><strong>Partage :</strong> Découvrez ou redécouvrez le monde agricole en famille.</li>
          <li><strong>Activités pour tous :</strong> Spectacles, ateliers interactifs, et espace buvette/restauration.
          </li>
          <li>
            <ul><strong>Services exclusifs :</strong>
              <li>Réservez vos repas ou inscrivez vos enfants à la course.</li>
              <li>Participez au défilé ou exposez vos produits en tant que commerçant.</li>
              <li>Explorez notre carte interactive pour ne rien manquer de l’événement.</li>
            </ul>
          </li>
        </ul>
        La Fête du Tracteur, c’est <strong>un mélange de tradition et de modernité</strong> au service d’une expérience authentique et
        chaleureuse.

        Rendez-vous à La Sommette pour une journée qui ne manquera pas de laisser des souvenirs impérissables !
      </p>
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
  text-align: justify;
  font-size: 1.2em;
  line-height: 1.6;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  margin-top: 20px;
  margin-bottom: 20px;
}

.event-description h3 {
  margin-top: 20px;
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
