<template>
  <div class="root">
    <v-container :class="[isMobile ? 'max-sm' : 'max-lg']">
      <v-row>
        <v-col lg="2" cols="12" class="pa-0" />
        <v-col lg="9" cols="12" class="pa-0">
          <div class="about">
            <div class="reward">
              <div v-for="badge in badges" :key="badge.key" class="item">
                <figure>
                  <i :class="badge.icon" :style="{ color: 'var(--v-' + badge.color + '-base)' }" />
                </figure>
                <p class="use-text-paragraph">{{ $t('profileLanding.' + badge.key + '_text') }}</p>
                <h5 class="use-text-subtitle">{{ $t('profileLanding.' + badge.key + '_title') }}</h5>
              </div>
            </div>
            <hidden point="mdUp">
              <div class="socmed">
                <v-btn icon small class="margin">
                  <i class="ion-logo-facebook" />
                </v-btn>
                <v-btn icon small class="margin">
                  <i class="ion-logo-twitter " />
                </v-btn>
                <v-btn icon small class="margin">
                  <i class="ion-logo-instagram" />
                </v-btn>
                <v-btn icon small class="margin">
                  <i class="ion-logo-linkedin" />
                </v-btn>
              </div>
            </hidden>
            <hidden point="mdUp">
              <h5>
                {{ $t('profileLanding.banner_desc') }}
              </h5>
            </hidden>  
            <v-card class="photo">
              <figure>
                <img :src="logo" :alt="brand.unisex.name" />
              </figure>
              <span class="frame" />
            </v-card>
          </div>
          <div class="line" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style lang="scss" scoped>
@import './about-style.scss';
</style>

<script>
import Hidden from '../Hidden'
import brand from '~/static/text/brand'
import { badges } from '~/static/text/about'
import logo from '~/static/images/gdb-logo.png'

export default {
  components: {
    Hidden
  },
  data() {
    return {
      brand: brand,
      logo: logo,
      badges: badges
    }
  },
  computed: {
    isMobile() {
      const smDown = this.$store.state.breakpoints.smDown
      return smDown.indexOf(this.$mq) > -1
    }
  }
}
</script>
