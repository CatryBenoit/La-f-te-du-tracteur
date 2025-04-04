<template>
  <div class="admin-faq">
    <h1>Administration FAQ</h1>

    <input v-model="newQuestion" placeholder="Nouvelle question" />
    <input v-model="newAnswer" placeholder="Nouvelle réponse" />

    <select v-model="newCategory">
      <option disabled value="">-- Catégorie --</option>
      <option v-for="type in categories" :key="type.id" :value="type.id">
        {{ type.label }}
      </option>
    </select>

    <button @click="create">Créer</button>

    <div v-for="faq in faqs" :key="faq.id" class="faq-item">
      <h3><strong>{{ faq.question }}</strong> ({{ getCategoryLabel(faq.category_id) }})</h3>
      <p>{{ faq.answer }}</p>
      <button @click="edit(faq)">✏️</button>
      <button @click="remove(faq.id)">🗑️</button>
    </div>
  </div>
</template>

<script>
import {
  getAllFAQs,
  getAllCategories,
  createFAQ,
  updateFAQ,
  deleteFAQ,
} from "@/services/faq.service";

export default {
  name: "AdminFAQ",
  data() {
    return {
      faqs: [],
      categories: [],
      newQuestion: "",
      newAnswer: "",
      newCategory: "",
      editingId: null,
    };
  },
  created() {
    this.fetchFAQs();
    this.fetchCategories();
  },
  methods: {
    getCategoryLabel(id) {
      const category = this.categories.find(cat => cat.id === id);
      return category ? category.label : `Catégorie ${id}`;
    },
    async fetchFAQs() {
      try {
        this.faqs = await getAllFAQs();
      } catch (e) {
        console.error("Erreur FAQ :", e);
      }
    },
    async fetchCategories() {
      try {
        this.categories = await getAllCategories();
      } catch (e) {
        console.error("Erreur catégories :", e);
      }
    },
    async create() {
      if (!this.newQuestion || !this.newAnswer || !this.newCategory) return;

      const faqData = {
        question: this.newQuestion,
        answer: this.newAnswer,
        category_id: this.newCategory,
      };

      if (this.editingId) {
        await updateFAQ(this.editingId, faqData);
        this.editingId = null;
      } else {
        await createFAQ(faqData);
      }

      this.newQuestion = "";
      this.newAnswer = "";
      this.newCategory = "";
      await this.fetchFAQs();
    },
    edit(faq) {
      this.newQuestion = faq.question;
      this.newAnswer = faq.answer;
      this.newCategory = faq.category_id;
      this.editingId = faq.id;
    },
    async remove(id) {
      await deleteFAQ(id);
      await this.fetchFAQs();
    },
  },
};
</script>

<style scoped>
.admin-faq {
  max-width: 800px;
  margin: 100px auto 50px auto;
  padding: 30px;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
}

.admin-faq h1 {
  text-align: center;
  font-size: 2.4rem;
  color: #2c3e50;
  margin-bottom: 30px;
  font-weight: 700;
}

/* Formulaire */
.admin-faq input,
.admin-faq select {
  display: block;
  width: 100%;
  margin-bottom: 15px;
  padding: 12px 16px;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  transition: border-color 0.3s;
}

.admin-faq input:focus,
.admin-faq select:focus {
  border-color: #28a745;
  outline: none;
}

.admin-faq button {
  padding: 10px 22px;
  font-size: 1rem;
  margin-top: 10px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.admin-faq button:hover {
  background-color: #218838;
}

/* Liste des FAQs */
.faq-item {
  background: #f5f5f5;
  border: 1px solid #ddd;
  padding: 16px 20px;
  margin-top: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.04);
  transition: transform 0.2s ease;
}

.faq-item:hover {
  transform: translateY(-2px);
}

.faq-item h3 {
  font-size: 1.2rem;
  color: #2c3e50;
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-item p {
  font-size: 1rem;
  color: #555;
  margin-bottom: 12px;
}

.faq-item button {
  margin-right: 8px;
  font-size: 1.2rem;
  background: none;
  border: none;
  cursor: pointer;
  transition: transform 0.2s;
}

.faq-item button:hover {
  transform: scale(1.2);
}
</style>
