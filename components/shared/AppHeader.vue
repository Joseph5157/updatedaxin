<template>
  <nav>
    <div class="container">
      <a href="#home" class="nav-logo">
        <img src="/logo.png.jpeg" alt="PlagExpert logo" />
      </a>
      <div class="nav-links">
        <a href="/#services">Services</a>
        <a href="/#how">How it works</a>
        <NuxtLink to="/pricing">Pricing</NuxtLink>
        <NuxtLink to="/faq">FAQ</NuxtLink>
      </div>
      <div class="nav-right">
        <a href="https://wa.me/919999999999?text=Hello%20PlagExpert%2C%20I%20need%20help" class="nav-login">
          Contact
          <AppIcon name="message-circle" />
        </a>
        <a href="https://wa.me/919999999999" class="btn btn-primary btn-sm">WhatsApp Us</a>
      </div>
    </div>
  </nav>
</template>
