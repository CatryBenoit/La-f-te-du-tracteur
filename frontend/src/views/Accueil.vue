<template>
  <div class="home-page text-center">
    <section class="hero-section">
      <!-- <img src="@/assets/tractor-event.jpg" alt="Fête du Tracteur" class="hero-image" /> -->
      <div class="hero-text">
        <h1>La Fête du Tracteur</h1>
        <h2>Dimanche 7 septembre</h2>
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
      <!--<img src="../assets/course_tracteur_pedales.png" style="width: 35%; margin-right: 10px">
      <img src="../assets/course_tracteur_pedales_2.png" style="width: 35%">-->

      <div class="container">
        <div class="row">
          <!-- Colonne gauche : Carrousel -->
          <div class="col-md-6">
            <b-carousel
                id="carousel-fade"
                style="text-shadow: 0px 0px 2px #000"
                fade
                indicators
                img-width="1024"
                img-height="480"
                @sliding-end="onSlideChange"
            >
              <b-carousel-slide
                  v-for="(slide, index) in slides"
                  :key="index"
                  :img-src="slide.imgSrc"
              ></b-carousel-slide>
            </b-carousel>
          </div>

          <!-- Colonne droite : Texte associé -->
          <div class="col-md-6" style="text-align: justify;">
            <div v-html="currentCaption"></div>
          </div>
        </div>
      </div>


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
        La Fête du Tracteur, c’est <strong>un mélange de tradition et de modernité</strong> au service d’une expérience
        authentique et
        chaleureuse.

        Rendez-vous à La Sommette pour une journée qui ne manquera pas de laisser des souvenirs impérissables !
      </p>

      <div class="newsletter-section">
        <h3>Restez informé des dernières actualités !</h3>
        <NewsLetterForm @subscribe-newsletter="handleSubscription" />
      </div>
    </section>


  </div>
</template>

<script>
import axios from "axios";
import image1 from "@/assets/image_presentation.jpg";
import image2 from "@/assets/course_tracteur_pedales.png";
import image3 from "@/assets/buvette.png"
import NewsLetterForm from "@/components/NewsLetterForm.vue";


export default {
  name: "HomePage",
  components: {
    NewsLetterForm,
  },
  data() {
    return {
      // Liste des diapositives
      slides: [
        {
          caption: "<h3>Un défilé de tracteurs anciens</h3><br>Un défilé de plus de 150 tracteurs anciens, véritables morceaux du patrimoine agricole.</p>",
          imgSrc: image1,
        },
        {
          caption: "<h3>Une course de tracteurs à pédales pour les plus jeunes</h3><br>Une course de tracteurs à pédales conviviales saura ravir les jeunes futurs défileurs!",
          imgSrc: image2,
        },
        {
          caption: "<h3>N'ayez pas peur d'avoir soif !</h3><br>Nos équipes sont là pour vous ravitailler toute la journée !",
          imgSrc: image3,
        },
      ],
      // Texte affiché dans la colonne droite
      currentCaption: "First Slide",
    };
  },
  methods: {
    // Mise à jour du texte lors du changement de diapositive
    onSlideChange(index) {
      this.currentCaption = this.slides[index].caption;
    },
    handleSubscription(email) {
      console.log("E-mail reçu dans handleSubscription :", email);
      // Appeler une API backend pour gérer l'abonnement
      axios
          .post("http://localhost:3000/api/newsletter/subscribe", { email })
          .then((response) => {
            console.log("Réponse backend :", response.data);
            alert("Abonnement réussi ! Les e-mails ont été envoyés.");
          })
          .catch((error) => {
            console.error("Erreur lors de l'inscription :", error);
            alert("Une erreur est survenue lors de l'inscription. Veuillez réessayer.");
          });
    },
  },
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

.hero-section {
  background-image: url('@/assets/plein-les-yeux-1693761180.jpg'); /* Chemin vers votre image */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 100vh; /* Ajustez la hauteur selon vos besoins */
}

.hero-section h1 {
  color: white;
  font-size: 6em;
  text-shadow: black 1px 1px 5px;
}

.hero-section h2 {
  color: white;
  font-size: 3.5em;
  text-shadow: black 1px 1px 5px;
}

.hero-section p {
  color: whitesmoke;
  text-shadow: black 1px 1px 2px;
  font-size: 2em;
}

.newsletter-section {
  text-align: center;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  margin-top: auto;
}

.home-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  justify-content: space-between;
}

</style>
