<template>
  <div class="video-player">
    <video
      :key="src"
      controls
      :poster="poster"
      preload="metadata"
      class="video-box"
    >
      <source :src="src" type="video/mp4" />
      您的浏览器不支持视频播放
    </video>
  </div>
</template>

<script setup>
defineProps({
  src: { type: String, default: '' },
  poster: { type: String, default: '' }
})
</script>

<style scoped>
.video-player {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: #000;
}

.video-box {
  width: 100%;
  display: block;
}
</style>
