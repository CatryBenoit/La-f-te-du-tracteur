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
          :class="['faq-question-card', { expanded: activeQuestion === question.idQuestion }]"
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