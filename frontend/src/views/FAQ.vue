<template>
  <div class="faq-container">
    <h1 class="faq-title">Foire aux Questions</h1>

    <div class="faq-types">
      <button
          v-for="type in types"
          :key="type"
          @click="setActiveType(type)"
          :class="['faq-type-button', { active: activeType === type }]"
      >
        {{ getCategoryLabel(type) }}
      </button>
    </div>

    <div v-if="activeType" class="faq-questions">
      <h2>Questions sur la catégorie {{ getCategoryLabel(activeType) }}</h2>

      <div
          v-for="question in getQuestionsByType(activeType)"
          :key="question.id"
          :class="['faq-question-card', { expanded: activeQuestion === question.id }]"
      >
        <h3 @click="toggleQuestion(question.id)">
          {{ question.question }}
        </h3>
        <p v-if="activeQuestion === question.id">
          {{ question.answer }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { getAllFAQs, getAllCategories } from "@/services/faq.service.js";

export default {
  name: "FaqPage",
  data() {
    return {
      questions: [],
      categories: [],
      activeType: null,
      activeQuestion: null,
    };
  },
  computed: {
    types() {
      const uniqueCategories = new Set(this.questions.map(q => q.category_id));
      return Array.from(uniqueCategories);
    }
  },
  methods: {
    getCategoryLabel(id) {
      const category = this.categories.find(cat => cat.id === id);
      return category ? category.label : `Catégorie ${id}`;
    },
    async fetchFAQs() {
      try {
        this.questions = await getAllFAQs();
        this.categories = await getAllCategories();
      } catch (error) {
        console.error("Erreur lors de la récupération des FAQs :", error);
      }
    },
    setActiveType(typeId) {
      this.activeType = typeId;
      this.activeQuestion = null;
    },
    getQuestionsByType(typeId) {
      return this.questions.filter((q) => q.category_id === typeId);
    },
    toggleQuestion(questionId) {
      this.activeQuestion = this.activeQuestion === questionId ? null : questionId;
    },
  },
  mounted() {
    this.fetchFAQs();
  }
};
</script>


<style scoped>
/* Ton style d'origine inchangé */
.faq-container {
  margin-top: 100px;
  padding: 0 20px;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}

.faq-title {
  font-size: 2.8rem;
  font-weight: 600;
  color: #2d2d2d;
  text-align: center;
  margin-bottom: 30px;
}

.faq-types {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 40px;
}

.faq-type-button {
  padding: 10px 22px;
  font-size: 1.1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  background-color: #f5f5f5;
  cursor: pointer;
  transition: all 0.3s ease;
}

.faq-type-button:hover {
  background-color: #e9e9e9;
  border-color: #bbb;
}

.faq-type-button.active {
  background-color: #28a745;
  color: white;
  border-color: #28a745;
  font-weight: 600;
}

.faq-questions {
  margin-top: 30px;
}

.faq-questions h2 {
  font-size: 1.8rem;
  margin-bottom: 20px;
  text-align: center;
  color: #444;
}

.faq-question-card {
  background-color: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 16px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.06);
  transition: transform 0.2s ease, box-shadow 0.3s ease;
}

.faq-question-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.08);
}

.faq-question-card h3 {
  margin: 0;
  font-size: 1.2rem;
  color: #2b2b2b;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.faq-question-card h3::after {
  content: "▾";
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.faq-question-card.expanded h3::after {
  transform: rotate(180deg);
}

.faq-question-card p {
  margin: 0;
  margin-top: 10px;
  font-size: 1rem;
  line-height: 1.5;
  color: #555;
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
