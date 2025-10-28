<script setup>
import CodeMirror from '@vue/repl/codemirror-editor'
import { onMounted, useTemplateRef, reactive, watch } from 'vue'
import { Repl, useStore, useVueImportMap } from '@vue/repl'
import '@vue/repl/style.css'

//定義屬性
const props = defineProps({
    ltStyle: {
        type: Object,
        default: () => ({ width: '100%', height: '400px' }),
    },
    ltCode: {
        type: String,
        default: '',
    },
});

//區域變數
const rootRef = useTemplateRef('rootRef')

// const templateStr = `
// <script setup>
// import { ref } from 'vue'
// const count = ref(0)
// \</script\>
// <template>
//   {{ count }}
//   <button @click="count++">Count</button>
//   <lt-button :lt-data="{ key: 'value3' }" lt-icon="Search" lt-circle="true" @lt-click="console.log($event.detail[0]);"></lt-button><p></p>
// </template>
// `;

const store = useStore({});
    if (store.sfcOptions.script)
    {
        store.sfcOptions.script.customElement = (tag) => tag.toLowerCase().startsWith("lt-");//沒效果
    }
// 太早給，沒效果
// const store = useStore({ 
//       files : ref({
//         'App.vue': templateStr
//       }) 
// });
  //alert(store.setImportMap);
  // store.setImportMap({
  //   imports: {
  //     "myElements": "http://localhost:5173/my-elements.cjs.js"
  //   }
  // }, true)

// watch
watch(
    () => props.ltCode,
    (newVal, oldVal) => {
        changeCode(false);
    }
    ,{ immediate: false }//第1次不執行
)

const insertWCResources = () => {
    const el = rootRef.value?.$el;
    if (el) {
        const iframe = el.querySelector('iframe');
        if (iframe && iframe.contentDocument) {
            const doc = iframe.contentDocument

            // 插入 Web Component JS
            if (!doc.querySelector('script[data-wc]')) {
                const script = doc.createElement('script')
                //script.src = 'http://localhost:5173/my-elements.cjs.js'
                script.src = './my-elements.cjs.js'
                script.dataset.wc = true// 標記已插入過
                doc.head.appendChild(script)
                //alert('插入 Web Component JS')
            }

            // 插入 CSS
            if (!doc.querySelector('link[data-wc-style]')) {
                const link = doc.createElement('link')
                link.rel = 'stylesheet'
                link.href = './my-elements.css'
                link.dataset.wcStyle = true// 標記已插入過
                doc.head.appendChild(link)
            }
        }
    }
}

const changeCode = (isFirst) => {
    store.setFiles(
    {
        'App.vue': props.ltCode
    },
        'App.vue',
    )
            //alert(JSON.stringify(store.state.files));
            //store.compileFile('App.vue');
    const el = rootRef.value?.$el;
    if (el) {
        //取得el底下的iframe
        //const iframe = el.querySelector('iframe');
        //debugger;

        setTimeout(() => {
            insertWCResources();
            
            // 重新編譯目前 main 檔
            //store.compileFile(store.state.mainFile);
            //store.compileFile(store.mainFile);
            //store.state.files['App.vue'].code = props.ltCode + '\n\n';//強制觸發改變
        }, 500);//再跑一次新iframe的insertWCResources();

        //insertWCResources();
        // watch(
        //     reactive(iframe.parentElement),//這個iframe馬上會被移除，所監聽它的 parentElement
        //     (newVal, oldVal) => {
        //         alert(iframe.parentElement);
        //         insertWCResources();//再跑一次新iframe的insertWCResources();
        //     }
        //     ,{ immediate: false }//在创建侦听器时，立即执行一遍回调。
        //     ,{ once: true }//一次性侦听器，希望回调只在源变化时触发一次
        // )
        // setTimeout(() => {
        //     //const iframe = document.querySelector('.vue-repl iframe')
        //     alert(iframe.parentElement);
        //     insertWCResources();
        // }, 1000)
    }
}

//生命週期
onMounted(() => {
    const el = rootRef.value?.$el;
    el.sfcOptions =  {
          script: {
            //inlineTemplate: false,
            //customElement : (tag) => tag.toLowerCase().startsWith("lt-")
            customElement : (tag) => alert(tag)//沒效果
          },
        }
  // store.setImportMap沒效果
  // store.setImportMap({
  //   imports: {
  //     "myElements": "http://localhost:5173/my-elements.cjs.js"
  //   }
  // }, true)
    changeCode(true);



//     setTimeout(() => {
//     const iframe = document.querySelector('.vue-repl iframe')
// insertWCResources(iframe);

//     }, 1000)

  //alert(store.getImportMap());
  //alert(JSON.stringify(store.getImportMap()));
  //alert(JSON.stringify(store.files));
  //document.getElementById('footer').innerText = JSON.stringify(store.files);

});

</script>
<template>
<Repl id="rootRepl" ref="rootRef" :store="store" :editor="CodeMirror" showOpenSourceMap="false" showImportMap="true" :style="props.ltStyle" />
</template>