import { createApp } from 'vue'
import { createPinia } from 'pinia'

// 引入UnoCSS生成的样式
import 'virtual:uno.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
