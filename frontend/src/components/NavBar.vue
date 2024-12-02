<template>
  <div>
    <b-navbar toggleable="lg" type="dark" variant="success">
      <div class="d-flex align-items-center">
        <img src="@/assets/logosae.webp" class="img-fluid" style="max-height: 4vh;" alt="Logo">
      </div>
      <b-navbar-brand href="#">Fête du tracteur</b-navbar-brand>

      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

      <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav>
          <b-nav-item href="/Accueil">Accueil</b-nav-item>
          <b-nav-item href="/Boutique">Boutique</b-nav-item>
          <b-nav-item href="/FAQ">FAQ</b-nav-item>
          <b-nav-item href="/Activites">Activités</b-nav-item>
        </b-navbar-nav>

        <!-- Right aligned nav items -->
        <b-navbar-nav class="ml-auto">

          <b-nav-item-dropdown text="Lang" right>
            <b-dropdown-item href="#">FR</b-dropdown-item>
            <b-dropdown-item href="#">EN</b-dropdown-item>
          </b-nav-item-dropdown>

          <b-nav-item-dropdown right>
            <!-- Using 'button-content' slot -->
            <template #button-content>
              <em>User</em>
            </template>
            <b-dropdown-item href="#">Profile</b-dropdown-item>
            <b-dropdown-item href="#">Sign Out</b-dropdown-item>
          </b-nav-item-dropdown>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
</template>

<script>
export default {
  name: 'NavBar'
}
</script>
