<template>
  <v-container>
    <div class="counter-wrap">
      <div id="watched_counter" />
      <v-container class="max-md">
        <v-row
          align="center"
          justify="center"
          class="root spacing6"
        >
          <v-col
            v-for="counter in counters"
            :key="counter.key"
            md="4"
            class="pa-6"
          >
            <div class="counter-item">
              <div class="text" v-if="loaded">
                <i :class="counter.icon" :style="{ color: 'var(--v-' + counter.color + '-base)' }" />
                <h4 class="use-text-title">
                  <span
                    v-countUp:onWindowScroll.once="{
                      watchedElId: 'watched_counter',
                      startValue: 0,
                      endValue: counter.value,
                      options: { duration: 1 }
                    }"
                  />
                </h4>
              </div>
              <h6 class="use-text-subtitle2">
                {{ $t('profileLanding.' + counter.key) }}
              </h6>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </div>
  </v-container>
</template>

<style lang="scss" scoped>
@import 'counter-style.scss';
</style>

<script>
import { counters } from '~/static/text/about'

export default {
  data() {
    return {
      loaded: false,
      counters: counters
    }
  },
  mounted() {
    this.loaded = true
  }
}
</script>
