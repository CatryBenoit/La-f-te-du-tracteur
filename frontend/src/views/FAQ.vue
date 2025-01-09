<template>
  <div class="faq-container">
    <h1 class="faq-title">Foire aux Questions</h1>
    <div class="faq-types">
      <button
          v-for="type in types"
          :key="type.idTypeQuestion"
          @click="setActiveType(type.idTypeQuestion)"
          :class="['faq-type-button', { active: activeType === type.idTypeQuestion }]"
      >
        {{ type.LabelTypeQuestion }}
      </button>
    </div>

    <div v-if="activeType" class="faq-questions">
      <h2>Questions sur {{ getActiveTypeLabel() }}</h2>
      <div
          v-for="question in getQuestionsByType(activeType)"
          :key="question.idQuestion"
          class="faq-question-card"
      >
        <h3 @click="toggleQuestion(question.idQuestion)">
          {{ question.Question }}
        </h3>
        <p v-if="activeQuestion === question.idQuestion">
          {{ question.response }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import questionsData from "@/assets/FaqData.json";
import typesData from "@/assets/typeQuestionData.json";

export default {
  name: "FaqPage",
  data() {
    return {
      questions: questionsData,
      types: typesData,
      activeType: null,
      activeQuestion: null,
    };
  },
  methods: {
    setActiveType(typeId) {
      this.activeType = typeId;
      this.activeQuestion = null;
    },
    getQuestionsByType(typeId) {
      return this.questions.filter((question) => question.typequestion === typeId);
    },
    toggleQuestion(questionId) {
      this.activeQuestion = this.activeQuestion === questionId ? null : questionId;
    },
    getActiveTypeLabel() {
      const type = this.types.find((t) => t.idTypeQuestion === this.activeType);
      return type ? type.LabelTypeQuestion : "";
    },
  },
};
</script>

<style scoped>
.faq-container {
  margin-top: 75px; /* Ajuste la marge supérieure */
}

h1 {
  margin-bottom: 20px; /* Espace sous le titre */
  font-size: 2.5rem; /* Taille du titre ajustée */
  text-align: center; /* Centrer le titre */
  color: #333; /* Couleur du texte */
}


.faq-title {
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #333;
}

.faq-types {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
}

.faq-type-button {
  padding: 10px 20px;
  font-size: 1.2rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f9f9f9;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.faq-type-button:hover {
  background-color: #e0e0e0;
}

.faq-type-button.active {
  background-color: #28a745;
  color: white;
  border-color: #28a745;
}

.faq-questions {
  display: flex;
  flex-direction: column;
  gap: 15px;
  text-align: left;
}

.faq-question-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  background-color: #fff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.faq-question-card:hover {
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-3px);
}

.faq-question-card h3 {
  margin: 0;
  font-size: 1.2rem;
  color: #333;
  cursor: pointer;
  transition: color 0.3s ease;
}

.faq-question-card h3:hover {
  color: #28a745;
}

.faq-question-card p {
  margin-top: 10px;
  font-size: 1rem;
  color: #555;
}
</style>