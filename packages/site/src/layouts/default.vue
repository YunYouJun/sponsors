<template>
  <main
    class="site-layout min-h-screen p-4 text-center text-gray-700 dark:text-gray-200"
    bg="cover center no-repeat fixed"
  >
    <BaseMenu />
    <router-view />
    <BaseFooter />
  </main>
</template>

<style>
html:not(.dark) .site-layout {
  background-image: url('https://cos.yunyoujun.cn/img/bg/stars-timing-0-blur-30px.jpg');
}
</style>
