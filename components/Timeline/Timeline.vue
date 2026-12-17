<template>
  <div v-if="loaded">
    <div id="timeline">
      <div class="root" v-scroll="handleScroll">
        <v-container :class="{'fixed-width': isDesktop}">
          <v-row>
            <v-col lg="2" cols="12" class="pa-0">
              <hidden point="mdDown">
                <h2 class="name-deco">
                  {{ brand.unisex.name }}
                </h2>
              </hidden>
            </v-col>
            <v-col lg="10" cols="12" class="pa-0">
              <v-row class="spacing3">
                <v-col md="5" sm="6" cols="12" class="px-sm-3 px-6 py-0">
                  <div class="history">
                    <h5 class="title-timeline use-text-subtitle">
                      {{ $t('profileLanding.timeline_experience') }}
                    </h5>
                    <u-animate-container>
                      <ul>
                        <li v-for="item in timeline" :key="item">
                          <u-animate
                            :offset="100"
                            name="fadeInLeftShort"
                            duration="0.3s"
                          >
                            <div>
                              <h3 class="use-text-subtitle2 pb-2">{{ $t('profileLanding.' + item + '_title') }}</h3>
                              <p class="mb-2">{{ $t('profileLanding.' + item + '_desc') }}</p>
                              <p class="time">{{ $t('profileLanding.' + item + '_time') }}</p>
                            </div>
                          </u-animate>
                        </li>
                      </ul>
                    </u-animate-container>
                  </div>
                </v-col>
                <v-col sm="6" cols="12" class="px-sm-3 px-6 py-0">
                  <div class="progress-wrap">
                    <h5 class="title-timeline use-text-subtitle">
                      {{ $t('profileLanding.timeline_skill') }}
                    </h5>
                    <ul>
                      <li v-for="skill in skills" :key="skill.key">
                        <div class="text-icon">
                          <i :class="skill.icon" />
                          <h5 class="use-text-subtitle2">{{ $t('profileLanding.' + skill.key) }}</h5>
                        </div>
                        <v-progress-linear
                          :height="10"
                          :value="play ? skill.value : 0"
                          color="none"
                          class="progress"
                        />
                      </li>
                    </ul>
                  </div>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import './timeline-style.scss';
</style>

<script>
import Hidden from '../Hidden'
import brand from '~/static/text/brand'
import { timeline, skills } from '~/static/text/about'

export default {
  components: {
    Hidden
  },
  data() {
    return {
      loaded: false,
      brand: brand,
      timeline: timeline,
      skills: skills,
      play: false
    }
  },
  mounted() {
    this.loaded = true
  },
  methods: {
    handleScroll: function() {
      const top = this.offsetTop - window.innerHeight + 400
      if (window.scrollY > top) {
        return (this.play = true)
      }
      return false
    }
  },
  computed: {
    offsetTop: function() {
      const elm = document.getElementById('timeline')
      return elm.getBoundingClientRect().y
    },
    isDesktop() {
      const mdUp = this.$store.state.breakpoints.mdUp
      return mdUp.indexOf(this.$mq) > -1
    }
  }
}
</script>
