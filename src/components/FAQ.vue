<template>
  <div class="faq-container">
    <div v-for="type in sortedQuestions" :key="type.idTypeQuestion">
      <!-- label -->
      <h2 class="type-label">{{ type.LabelTypeQuestion }}</h2>

      <!-- question -->
      <div
          v-for="item in type.questions"
          :key="item.idQuestion"
          class="faq-box"
          @click="toggleAnswer(item.idQuestion)"
      >
        <div class="question-container">
          <p class="question">{{ item.Question }}</p>
          <span class="arrow" :class="{ rotated: activeIndex === item.idQuestion }">&#9660;</span>
        </div>
        <div v-if="activeIndex === item.idQuestion" class="response">
          <p>{{ item.response }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import faqData from '@/assets/FaqData.json';
import typeQuestionData from '@/assets/typeQuestionData.json';

export default {
  setup() {
    const activeIndex = ref(null);
    const sortedQuestions = ref([]);

    onMounted(() => {
      // Trier les questions par type
      const groupedQuestions = typeQuestionData.map(type => {
        return {
          ...type,
          questions: faqData.filter(question => question.typequestion === type.idTypeQuestion)
        };
      });

      // Filtrer les types sans questions
      sortedQuestions.value = groupedQuestions.filter(type => type.questions.length > 0);
    });

    const toggleAnswer = (id) => {
      activeIndex.value = activeIndex.value === id ? null : id;
    };

    return {
      sortedQuestions,
      activeIndex,
      toggleAnswer,
    };
  },
};
</script>

<style>
.faq-container {
  max-width: 1200px;
  margin: auto;
}

.faq-box {
  border: 1px solid #ddd;
  border-radius: 5px;
  padding: 15px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.faq-box:hover {
  background-color: #f9f9f9;
}

.question-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.question {
  font-weight: bold;
  font-size: 30px;
}

.arrow {
  font-size: 20px;
  transition: transform 0.3s;
}

.rotated {
  transform: rotate(180deg);
}

.response {
  margin-top: 20px;
  color: #333;
  text-align: justify;
}

.type-label {
  font-size: 48px;
  font-weight: bold;
  margin-top: 40px;
  margin-bottom: 10px;
  color: #555;
  display: flex;
}
</style>
