<template>
  <div class="home-page text-center">
    <section class="hero-section">
      <div class="hero-text">
        <h1>{{ $t('homePage.heroTitle') }}</h1>
        <h2>{{ $t('homePage.heroDate') }}</h2>
        <p>{{ $t('homePage.heroDescription') }}</p>
      </div>
    </section>

    <section class="event-description">
      <h2>{{ $t('homePage.eventTitle') }}</h2>
      <img src="../assets/image_presentation.jpg" style="width: 35%">
      <h3>{{ $t('homePage.unforgettableDay') }}</h3>
      <p>
        <strong>{{ $t('homePage.eventHighlights') }}</strong><br>
        <ul>
          <li><strong>{{ $t('homePage.highlights.parade') }}</strong></li>
          <li><strong>{{ $t('homePage.highlights.race') }}</strong></li>
          <li><strong>{{ $t('homePage.highlights.atmosphere') }}</strong></li>
        </ul>
      </p>

      <div class="container">
        <div class="row">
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

          <div class="col-md-6" style="text-align: justify;">
            <div v-html="currentCaption"></div>
          </div>
        </div>
      </div>

      <p v-html="$t('homePage.location')"></p>
      <img src="../assets/la_sommette.jpg" style="width: 30%">
      <h3>{{ $t('homePage.whyParticipate') }}</h3>
      <p>
        <ul>
          <li><strong>{{ $t('homePage.participationReasons.originality') }}</strong></li>
          <li><strong>{{ $t('homePage.participationReasons.sharing') }}</strong></li>
          <li><strong>{{ $t('homePage.participationReasons.activities') }}</strong></li>
          <li>
            <ul><strong>{{ $t('homePage.participationReasons.services.title') }}</strong>
              <li>{{ $t('homePage.participationReasons.services.reserve') }}</li>
              <li>{{ $t('homePage.participationReasons.services.participate') }}</li>
              <li>{{ $t('homePage.participationReasons.services.explore') }}</li>
            </ul>
          </li>
        </ul>
        {{ $t('homePage.conclusion') }}
      </p>

      <div class="signup-button-section">
        <router-link to="/inscriptionDefiler">
          <button class="btn btn-primary" style="margin-bottom: 20px;">
            {{ $t('homePage.signupButton') }}
          </button>
        </router-link>
      </div>

      <div class="newsletter-section container">
        <div class="card-newsletter shadow">
          <h3 class="mb-4">{{ $t('homePage.newsletterTitle') }}</h3>
          <NewsLetterForm @subscribe-newsletter="handleSubscription" />
        </div>
      </div>
    </section>
  </div>
</template>

<script>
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
      slides: [
        {
          caption: this.$t('homePage.carouselCaptions.parade'),
          imgSrc: image1,
        },
        {
          caption: this.$t('homePage.carouselCaptions.race'),
          imgSrc: image2,
        },
        {
          caption: this.$t('homePage.carouselCaptions.drinks'),
          imgSrc: image3,
        },
      ],
      currentCaption: this.$t('homePage.carouselCaptions.parade'),
    };
  },
  methods: {
    onSlideChange(index) {
      this.currentCaption = this.slides[index].caption;
    },
    handleSubscription(email) {
      alert(this.$t('homePage.thanksForSubscription', { email }));
    },
  },
};
</script>

<style scoped>
/* Styles page d'accueil */

/* bannière principale */
.hero-section {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 150px;
  background-image: url('@/assets/plein-les-yeux-1693761180.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 100vh;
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

/* description de l'événement */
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

/* section newsletter stylisée */
.newsletter-section {
  display: flex;
  justify-content: center;
  padding: 40px 0;
  background-color: #f4f4f4;
  margin-top: 60px;
}

.card-newsletter {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  max-width: 600px;
  width: 100%;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.card-newsletter h3 {
  font-size: 1.8rem;
  color: #28a745;
}

/* page entière */
.home-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  justify-content: space-between;
}

</style>