<template>
  <div class="illustration" id="vanta_art" />
</template>

<style lang="scss" scoped>
@import './hero-style.scss';
</style>

<script>
export default {
  mounted() {
    setTimeout(() => {
      window.VANTA.HALO({
        el: '#vanta_art',
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 400,
        minWidth: 400,
        size: 3,
        // Colores de la marca (ver referencias/BRANDING.md)
        backgroundColor: 0x0B1120, // fondo oscuro
        // El halo no pinta este color tal cual: lo mezcla en su shader.
        // Probados: verde -> anillo amarillento; cian claro -> casi blanco; azul -> cian/lavanda (el mejor)
        baseColor: 0x0284C7
      })
    }, 1000)
  }
}
</script>
