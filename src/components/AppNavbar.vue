<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <a href="#" class="navbar-logo"></a>
    </div>
    <ul class="navbar-links">
      <li><a href="./Accueil">Accueil</a></li>
      <li><a href="./présentation">Presentation</a></li>
      <li><a href="./FAQ">FAQ</a></li>
      <li><a href="./Boutique">Boutique</a></li>
      <li><a href="./Activite">Activité</a></li>
      <li><a href="./Login">login</a></li>
    </ul>
    <button class="navbar-toggle" @click="toggleMenu">
      ☰
    </button>
  </nav>
</template>

<script>
export default {
  data() {
    return {
      isMenuOpen: false
    };
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
    }
  }
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  background-color: #333;
  color: white;
  padding: 10px 20px;
  flex-direction: column;
}

.navbar-logo {
  color: #fff;
  font-size: 1.5em;
  text-decoration: none;
}

/* Liens de la nav bar */
.navbar-links {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}

.navbar-links li {
  margin-left: 20px;
}

.navbar-links a {
  color: white;
  text-decoration: none;
}

.navbar-links a:hover {
  text-decoration: underline;
}

.navbar-toggle {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5em;
  cursor: pointer;
}

@media (max-width: 768px) {
  .navbar-links {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 60px;
    right: 20px;
    background-color: #333;
    padding: 10px;
    border-radius: 5px;
  }
  .navbar-links li {
    margin: 10px 0;
  }
  .navbar-toggle {
    display: block;
  }
}

.navbar-links.show {
  display: flex;
}
</style>
