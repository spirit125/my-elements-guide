<script setup>
import LtPlayground from './LtPlayground.vue'
import { ref, watchEffect, onMounted } from 'vue'

const refCode = ref('');

const refUseLtType = ref(false);
const refLtType = ref('border-card');
const refUseLtClosable = ref(false);
const refLtClosable = ref(false);
const refUseLtAddable = ref(false);
const refLtAddable = ref(false);
const refUseLtTabPosition = ref(false);
const refLtTabPosition = ref('top');
const refUseLtStretch = ref(false);
const refLtStretch = ref(false);
const refUseLtHeight = ref(false);
const refLtHeight = ref('300px');
const refUseLtWidth = ref(false);
const refLtWidth = ref('800px');

watchEffect(async () => {
  refCode.value = `<script setup>
import { ref, reactive, useTemplateRef } from 'vue';
const layoutSource = reactive([
    { name: 'first', titleSlot: 'userTitle', contentSlot: 'user' },
    { name: 'second', titleSlot: 'secondTitle', contentSlot: 'second' },
    { name: 'third', title: '<b>Role</b>', contentUrl: 'http://localhost/test-my-elements-app/ShowAll' },
    { name: 'fourth', title: 'Task', contentHtml: 'Task Content' },
]);
const activeName = ref("third");

const handleTabClick = (tab, event) => {
  //console.log(tab, event)
}

<\/script>
<template>
    <lt-tabs ref="tabsRef1" 
        :lt-default-layout="layoutSource" :lt-model-active-name="activeName" ${ refUseLtType.value ? (`
        lt-type="${refLtType.value}"`) : '' } ${ refUseLtClosable.value ? (`
        lt-closable="${refLtClosable.value}"`) : '' } ${ refUseLtAddable.value ? (`
        lt-addable="${refLtAddable.value}"`) : '' } ${ refUseLtTabPosition.value ? (`
        lt-tab-position="${refLtTabPosition.value}"`) : '' } ${ refUseLtStretch.value ? (`
        lt-stretch="${refLtStretch.value}"`) : '' } ${ refUseLtHeight.value ? (`
        lt-height="${refLtHeight.value}"`) : '' } ${ refUseLtWidth.value ? (`
        lt-width="${refLtWidth.value}"`) : '' } 
        @lt-tab-click="handleTabClick">
        <div slot="userTitle">
            <div style="padding: 10px;">
                <h3>User Title Slot</h3>
            </div>
        </div>
        <div slot="user">
            <div style="padding: 10px;">
                <h3>User Content Slot</h3>
                <p>This content is provided via the 'user' slot.</p>
            </div>
        </div>
        <div slot="secondTitle">
            <div style="padding: 10px;">
                <h3>Second Slot Title</h3>
            </div>
        </div>
        <div slot="second">
            <div style="padding: 10px;">
                <h3>Second Slot Content（web component）</h3>
                <p>This content is provided via the 'second' slot.</p>
            </div>
        </div>
    </lt-tabs>
</template>
  `;
})

</script>
<template>
    <div>基本功能</div>
    <!-- 可捲動容器：max-height 設為 300px -->
    <div class="table-scroll" id="docTableScroll">
    <table class="doc-table">
        <thead>
            <tr>
                <th>屬性名稱</th>
                <th>說明</th>
                <th>型別</th>
                <th>預設值</th>
                <th>給值</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>ltDefaultLayout</td>
                <td>因為在不使用Vue的HTML中屬性值只能用字串，所以新增此屬性方便設定defineModel的初始值。此值會轉向<code>defineModel('ltModelLayout')</code></td>
                <td>String, Array</td>
                <td>—</td>
                <td>✅可輸入值：
                    <pre>
import CompA from './CompA.vue'
const layoutSource = reactive([
    { name: 'first', title: 'User', titleSlot: 'userTitle', contentSlot: 'user' },
    { name: 'second', title: 'Config', titleSlot: 'secondTitle', contentSlot: 'second' },
    { name: 'third', title: '<b>Role</b>', contentComponent: CompA },
    { name: 'fourth', title: 'Task', contentHtml: '<b>Role</b> Content' },
]);
                    </pre>
                    ✅給值範例：<code>:lt-default-layout="layoutSource"</code>
                </td>
            </tr>
            <tr>
                <td>ltInsertCssFile</td>
                <td>WebComponent用到了Shadow DOM機致，所以樣式隔離。這裡可以讓Shadow DOM裡面動態動態插入 style 樣式</td>
                <td>String</td>
                <td>—</td>
                <td>✅可輸入值：
                    <pre>
const cssFile = import.meta.env.BASE_URL + 'css/portal-app.css';
                    </pre>
                    ✅給值範例：<code>:lt-insert-css-file="cssFile"</code>
                </td>
            </tr>
            <tr>
                <td>ltProps</td>
                <td>傳給ltDefaultLayout的json想要自己指定屬性名稱，可以透過此屬性來設定，把原本的屬性名稱映射到新的名稱</td>
                <td>String, Object</td>
                <td>
                    <pre>
{ 
    name: 'name', 
    closable: 'closable', 
    title: 'title', 
    titleSlot: 'titleSlot', 
    contentHtml: 'contentHtml', 
    contentSlot: 'contentSlot', 
    contentComponent: 'contentComponent', 
    contentUrl: 'contentUrl' 
}
                    </pre>
                </td>
                <td>✅可輸入值：
                    <pre>
const definedProps = reactive({ 
    name: 'name', 
    closable: 'closable', 
    title: 'title', 
    titleSlot: 'titleSlot', 
    contentHtml: 'contentHtml', 
    contentSlot: 'contentSlot', 
    contentComponent: 'contentComponent', 
    contentUrl: 'contentUrl' 
});
                    </pre>
                    ✅給值範例：<code>:lt-props="definedProps"</code>
                </td>
            </tr>
            <tr>
                <td>ltType</td>
                <td>標籤風格，輸入值：card, border-card</td>
                <td>String</td>
                <td>border-card</td>
                <td>
                    ✅可輸入值：<code>card</code>、<code>border-card</code><br/>
                    ✅給值範例：<code>lt-type="border-card"</code>
                    <div class="doc-option">
                    <label><input type="checkbox" name="useLtType" v-model="refUseLtType"></input>將屬性加入程式範例中</label>
                    <select name="valLtType" v-model="refLtType" :disabled="!refUseLtType">
                        <option value="card">card</option>
                        <option value="border-card">border-card</option>
                    </select>
                    </div>
                </td>
            </tr>
            <tr>
                <td>ltClosable</td>
                <td>是否可關閉標籤</td>
                <td>Boolean, String</td>
                <td>false</td>
                <td>✅可輸入值：<br/>
                    true：輸入<code>true</code> 或 <code>"true"</code><br/>
                    false：輸入<code>false</code> 或 非<code>"true"</code>字串<br/>
                    ✅給值範例：<code>lt-closable="true"</code><br/>
                    <div class="doc-option">
                    <label><input type="checkbox" v-model="refUseLtClosable"></input>將屬性加入程式範例中</label>
                    <label><input type="checkbox" v-model="refLtClosable" :disabled="!refUseLtClosable"></input>true</label>
                    </div>
                </td>
            </tr>
            <tr>
                <td>ltAddable</td>
                <td>是否可新增標籤</td>
                <td>Boolean, String</td>
                <td>false</td>
                <td>✅可輸入值：<br/>
                    true：輸入<code>true</code> 或 <code>"true"</code><br/>
                    false：輸入<code>false</code> 或 非<code>"true"</code>字串<br/>
                    ✅給值範例：<code>lt-addable="true"</code><br/>
                    <div class="doc-option">
                    <label><input type="checkbox" v-model="refUseLtAddable"></input>將屬性加入程式範例中</label>
                    <label><input type="checkbox" v-model="refLtAddable" :disabled="!refUseLtAddable"></input>true</label>
                    </div>
                </td>
            </tr>
            <tr>
                <td>ltTabPosition</td>
                <td>標籤位置</td>
                <td>Boolean, String</td>
                <td>top</td>
                <td>
                    ✅可輸入值：<code>top</code>、<code>right</code>、<code>bottom</code>、<code>left</code><br/>
                    ✅給值範例：<code>lt-tab-position="top"</code><br/>
                    <div class="doc-option">
                    <label><input type="checkbox" v-model="refUseLtTabPosition"></input>將屬性加入程式範例中 </label>
                    <select name="valLtTabPosition" v-model="refLtTabPosition" :disabled="!refUseLtTabPosition">
                        <option value="top">Top</option>
                        <option value="bottom">Bottom</option>
                        <option value="left">Left</option>
                        <option value="right">Right</option>
                    </select>
                    </div>
                </td>
            </tr>
            <tr>
                <td>ltStretch</td>
                <td>標籤寬度是否自動填滿，輸入值：true 或 "true"</td>
                <td>Boolean, String</td>
                <td>false</td>
                <td>✅可輸入值：<br/>
                    true：輸入<code>true</code> 或 <code>"true"</code><br/>
                    false：輸入<code>false</code> 或 非<code>"true"</code>字串<br/>
                    ✅給值範例：<code>lt-stretch="true"</code><br/>
                    <div class="doc-option">
                    <label><input type="checkbox" v-model="refUseLtStretch"></input>將屬性加入程式範例中</label>
                    <label><input type="checkbox" v-model="refLtStretch" :disabled="!refUseLtStretch"></input>true</label>
                    </div>
                </td>
            </tr>
            <tr>
                <td>ltBeforeLeave</td>
                <td>切換標籤前的鉤子，返回 false 或者返回 Promise 代表阻止切換</td>
                <td>Function</td>
                <td>—</td>
                <td>—</td>
            </tr>
            <tr>
                <td>ltHeight</td>
                <td>標籤內容區域的高度</td>
                <td>String</td>
                <td>—</td>
                <td>✅可輸入值：輸入<code>200px</code>、<code>50%</code>等有效的 CSS 高度值<br/>
                    ✅給值範例：<code>lt-height="200px"</code><br/>
                    <div class="doc-option">
                    <label><input type="checkbox" v-model="refUseLtHeight"></input>將屬性加入程式範例中</label>
                    <input type="text" v-model="refLtHeight" :disabled="!refUseLtHeight"></input>
                    </div>
                </td>
            </tr>
            <tr>
                <td>ltWidth</td>
                <td>標籤內容區域的寬度</td>
                <td>String</td>
                <td>—</td>
                <td>✅可輸入值：輸入<code>200px</code>、<code>50%</code>等有效的 CSS 寬度值<br/>
                    ✅給值範例：<code>lt-width="200px"</code><br/>
                    <div class="doc-option">
                    <label><input type="checkbox" v-model="refUseLtWidth"></input>將屬性加入程式範例中</label>
                    <input type="text" v-model="refLtWidth" :disabled="!refUseLtWidth"></input>
                    </div>
                </td>
            </tr>
        </tbody>
    </table>
    </div>
    <LtPlayground :lt-code="refCode" />
</template>
<style scoped>

/* 凍結 */
/* 讓表格容器可捲動，限制高度 500px */
.table-scroll {
  max-height: 500px;      /* 指定高度 */
  overflow: auto;         /* 出現捲軸時只讓內容區捲動 */
  border-radius: 6px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.04);
  background: white;
}

/* 表格樣式 */
table.doc-table {
  width: 99%;
  border-collapse: collapse;
  margin: 20px auto;
  font-family: "Segoe UI", "Microsoft JhengHei", sans-serif;
  font-size: 18px;
  color: #333;
  background-color: #fff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  border-radius: 6px;
}

/* 標題列 */
table.doc-table thead {
  color: white;
}

/* 凍結 */
/* 標題儲存格：使用 sticky 固定在容器頂端 */
table.doc-table thead th {
  position: sticky;            /* 使用 sticky 定位 */
  top: 0;                      /* 貼齊捲動容器頂端 */
  z-index: 5;                  /* 確保在內容之上 */
  background: #4b6cb7;
  color: #fff;
  padding: 12px 14px;
  text-align: left;
  font-weight: 600;
  white-space: nowrap;
  border-bottom: 1px solid rgba(0,0,0,0.08);
}

/* 一般儲存格 */
table.doc-table th,
table.doc-table td {
  padding: 10px 14px;
  border-bottom: 1px solid #e0e0e0;
  vertical-align: top;
}

/* 奇偶行交錯顏色 */
table.doc-table tbody tr:nth-child(even) {
  background-color: #f9f9f9;
}

/* 滑鼠滑過高亮 */
table.doc-table tbody tr:hover {
  background-color: #f1f5ff;
  transition: background-color 0.2s ease;
}

/* 多行程式區塊 */
table.doc-table pre {
  background: #f5f7fa;
  border: 1px solid #e2e6f0;
  border-radius: 4px;
  padding: 8px;
  margin: 6px 0;
  font-size: 13px;
  font-family: Consolas, "Courier New", monospace;
  overflow-x: auto;
}

/* 單行程式碼樣式 (<code>) */
table.doc-table code {
  background: #f3f4f6;
  color: #d63384; /* 稍帶粉紅的變數色 */
  font-family: Consolas, "Courier New", monospace;
  font-size: 13px;
  padding: 2px 5px;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
  white-space: nowrap;
}

/* .doc-option 的區塊 */
.doc-option {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
  padding: 6px 10px;
  background: #f9fafb;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
}

.doc-option label {
  display: flex;
  align-items: center;
  font-size: 16px;
  color: #444;
}

.doc-option input[type="checkbox"] {
  margin-right: 6px;
  transform: scale(1.1);
  accent-color: #4b6cb7; /* checkbox顏色 */
}

.doc-option select {
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
  background-color: white;
  font-size: 13px;
  color: #333;
  transition: border-color 0.2s;
}

.doc-option select:focus {
  outline: none;
  border-color: #4b6cb7;
  box-shadow: 0 0 0 2px rgba(75,108,183,0.2);
}

.doc-option input[type="text"] {
  padding: 6px 10px;
  font-size: 14px;
  color: #333;
  border: 1px solid #ccc;
  border-radius: 4px;
  outline: none;
  width: 120px;               /* 固定寬度可視需求調整 */
  transition: all 0.2s ease;
  background-color: #fff;
  box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
}

/* 聚焦效果 */
.doc-option input[type="text"]:focus {
  border-color: #4b6cb7;       /* 主色調一致 */
  box-shadow: 0 0 0 2px rgba(75,108,183,0.2);
}

/* 禁用狀態 */
.doc-option input[type="text"]:disabled {
  background-color: #f3f4f6;
  color: #999;
  border-color: #ddd;
  cursor: not-allowed;
  box-shadow: none;
}

</style>